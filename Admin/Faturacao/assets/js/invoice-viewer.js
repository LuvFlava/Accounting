(() => {
    const invoiceRows = document.getElementById("invoiceRows");
    if (!invoiceRows) return;

    function getInvoice(row) {
        const cells = [...row.cells];
        const number = row.querySelector("td strong")?.textContent.trim();
        const clientDetails = row.querySelector(".client-cell > span");
        const amountCell = row.querySelector(".amount-cell");
        const status = row.querySelector(".status-pill")?.textContent
            .replace(/^[•\s]+/, "")
            .trim() || row.dataset.status || "Pendente";

        if (!number || !number.startsWith("INV-")) return null;

        return {
            number,
            clientName: clientDetails?.childNodes[0]?.textContent.trim() || "Cliente",
            email: clientDetails?.querySelector("small")?.textContent.trim() || "",
            amount: amountCell?.textContent.trim() || "",
            status,
            dueDate: cells[5]?.textContent.trim() || "Não indicada"
        };
    }

    function pdfSafeText(value) {
        return String(value)
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^\x20-\x7E]/g, "?")
            .replace(/\\/g, "\\\\")
            .replace(/\(/g, "\\(")
            .replace(/\)/g, "\\)");
    }

    function htmlSafeText(value) {
        return String(value).replace(/[&<>"']/g, (character) => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]);
    }

    function createInvoicePreview(invoice) {
        const amount = htmlSafeText(invoice.amount || "Nao indicado");
        const companyName = window.finoraAuth?.isDemo ? "Empresa de demonstração" : "St. Andrews";
        return `
            <!doctype html>
            <html lang="pt">
            <head>
                <meta charset="utf-8">
                <style>
                    * { box-sizing: border-box; }
                    body { margin: 0; background: #f1f3f7; color: #1b2736; font: 13px Arial, sans-serif; }
                    .invoice-page { display: flex; flex-direction: column; width: min(595px, 100%); min-height: 842px; margin: 0 auto; padding: 48px; background: #fff; }
                    .invoice-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 20px; margin: -48px -48px 34px; padding: 30px 48px 26px; background: #0a2e52; color: #fff; }
                    .brand { margin: 0; font-size: 24px; letter-spacing: .04em; }
                    .demo-label { margin: 7px 0 0; color: #c7d8e7; font-size: 9px; font-weight: 700; letter-spacing: .09em; }
                    .invoice-number { margin: 2px 0 0; font-size: 13px; font-weight: 700; text-align: right; }
                    .invoice-heading { margin: 0 0 24px; color: #0a2e52; font-size: 20px; }
                    .details { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-bottom: 32px; }
                    .label { margin: 0 0 8px; color: #687486; font-size: 9px; font-weight: 700; letter-spacing: .08em; }
                    .client-name { margin: 0 0 5px; font-size: 15px; font-weight: 700; }
                    .detail-value { margin: 0 0 6px; color: #505d6e; font-size: 11px; }
                    .invoice-table { width: 100%; border-collapse: collapse; font-size: 10px; }
                    .invoice-table th { padding: 11px 8px; background: #f1f4f8; color: #687486; font-size: 8px; text-align: left; }
                    .invoice-table td { padding: 14px 8px; border-bottom: 1px solid #e3e8ef; }
                    .invoice-table th:not(:first-child), .invoice-table td:not(:first-child) { text-align: right; }
                    .summary { width: 230px; margin: 24px 0 0 auto; }
                    .summary-row { display: flex; justify-content: space-between; gap: 14px; margin: 0 0 12px; color: #687486; font-size: 11px; }
                    .summary-total { margin-top: 16px; padding-top: 14px; border-top: 1px solid #d5dce5; color: #0a2e52; font-size: 15px; font-weight: 700; }
                    .invoice-footer { margin-top: auto; padding-top: 20px; border-top: 1px solid #e3e8ef; color: #687486; font-size: 9px; line-height: 1.6; }
                    @media (max-width: 500px) { .invoice-page { padding: 28px 20px; } .invoice-header { margin: -28px -20px 26px; padding: 24px 20px; } .details { gap: 16px; } .invoice-table { font-size: 9px; } .invoice-table th, .invoice-table td { padding: 10px 4px; } }
                </style>
            </head>
            <body>
                <main class="invoice-page">
                    <header class="invoice-header">
                        <div>
                            <h1 class="brand">FINORA</h1>
                            <p class="demo-label">DOCUMENTO DE DEMONSTRAÇÃO</p>
                        </div>
                        <p class="invoice-number">${htmlSafeText(invoice.number)}</p>
                    </header>
                    <h2 class="invoice-heading">Factura</h2>
                    <section class="details">
                        <div>
                            <p class="label">FACTURAR A</p>
                            <p class="client-name">${htmlSafeText(invoice.clientName)}</p>
                            <p class="detail-value">${htmlSafeText(invoice.email || "Não indicado")}</p>
                        </div>
                        <div>
                            <p class="label">DETALHES DA FACTURA</p>
                            <p class="detail-value"><strong>Empresa:</strong> ${htmlSafeText(companyName)}</p>
                            <p class="detail-value"><strong>Estado:</strong> ${htmlSafeText(invoice.status)}</p>
                            <p class="detail-value"><strong>Vencimento:</strong> ${htmlSafeText(invoice.dueDate)}</p>
                        </div>
                    </section>
                    <table class="invoice-table">
                        <thead><tr><th>Descrição</th><th>Qtd.</th><th>Preço unitário</th><th>Total</th></tr></thead>
                        <tbody><tr><td>Serviços profissionais (demonstração)</td><td>1</td><td>${amount}</td><td>${amount}</td></tr></tbody>
                    </table>
                    <section class="summary">
                        <p class="summary-row"><span>Subtotal</span><strong>${amount}</strong></p>
                        <p class="summary-row"><span>Impostos</span><strong>0.00 Kz</strong></p>
                        <p class="summary-row summary-total"><span>Total</span><strong>${amount}</strong></p>
                    </section>
                    <footer class="invoice-footer">
                        Este documento é uma demonstração e não representa uma factura fiscal.<br>
                        Gerado pela Finora.
                    </footer>
                </main>
            </body>
            </html>
        `;
    }

    function createInvoicePdf(invoice) {
        const amount = invoice.amount || "Nao indicado";
        const companyName = window.finoraAuth?.isDemo ? "Empresa de demonstração" : "St. Andrews";
        const lines = [
            { text: "FINORA", size: 23, x: 48, y: 798, color: "1 1 1" },
            { text: "FACTURA", size: 13, x: 438, y: 799, color: "1 1 1" },
            { text: "DOCUMENTO DE DEMONSTRACAO", size: 8, x: 48, y: 778, color: "0.78 0.86 0.93" },
            { text: invoice.number, size: 11, x: 438, y: 778, color: "1 1 1" },
            { text: pdfSafeText(companyName).toLocaleUpperCase(), size: 9, x: 48, y: 735, color: "0.04 0.18 0.32" },
            { text: "FACTURAR A", size: 8, x: 48, y: 691, color: "0.39 0.44 0.51" },
            { text: invoice.clientName, size: 14, x: 48, y: 671, color: "0.10 0.15 0.22" },
            { text: invoice.email || "Nao indicado", size: 9, x: 48, y: 653, color: "0.39 0.44 0.51" },
            { text: "DETALHES DA FACTURA", size: 8, x: 350, y: 691, color: "0.39 0.44 0.51" },
            { text: `Estado: ${invoice.status}`, size: 9, x: 350, y: 671, color: "0.10 0.15 0.22" },
            { text: `Vencimento: ${invoice.dueDate}`, size: 9, x: 350, y: 653, color: "0.10 0.15 0.22" },
            { text: "DESCRICAO", size: 8, x: 60, y: 600, color: "0.39 0.44 0.51" },
            { text: "QTD.", size: 8, x: 348, y: 600, color: "0.39 0.44 0.51" },
            { text: "PRECO UNITARIO", size: 8, x: 394, y: 600, color: "0.39 0.44 0.51" },
            { text: "TOTAL", size: 8, x: 505, y: 600, color: "0.39 0.44 0.51" },
            { text: "Servicos profissionais (demonstracao)", size: 9, x: 60, y: 569, color: "0.10 0.15 0.22" },
            { text: "1", size: 9, x: 352, y: 569, color: "0.10 0.15 0.22" },
            { text: amount, size: 9, x: 394, y: 569, color: "0.10 0.15 0.22" },
            { text: amount, size: 9, x: 495, y: 569, color: "0.10 0.15 0.22" },
            { text: "Subtotal", size: 9, x: 390, y: 503, color: "0.39 0.44 0.51" },
            { text: amount, size: 9, x: 490, y: 503, color: "0.10 0.15 0.22" },
            { text: "Impostos", size: 9, x: 390, y: 481, color: "0.39 0.44 0.51" },
            { text: "0.00 Kz", size: 9, x: 490, y: 481, color: "0.10 0.15 0.22" },
            { text: "TOTAL", size: 10, x: 390, y: 449, color: "0.04 0.18 0.32" },
            { text: amount, size: 14, x: 475, y: 447, color: "0.04 0.18 0.32" },
            { text: "Este documento e uma demonstracao e nao representa uma factura fiscal.", size: 8, x: 48, y: 80, color: "0.39 0.44 0.51" },
            { text: "Gerado pela Finora", size: 8, x: 48, y: 62, color: "0.39 0.44 0.51" }
        ];
        const content = [
            "0.04 0.18 0.32 rg",
            "0 760 595 82 re f",
            "0.94 0.96 0.98 rg",
            "48 582 499 34 re f",
            "0.89 0.92 0.95 rg",
            "48 628 499 1 re f",
            "48 545 499 1 re f",
            "48 100 499 1 re f",
            ...lines.map((line) =>
                `${line.color} rg BT /F1 ${line.size} Tf 1 0 0 1 ${line.x} ${line.y} Tm (${pdfSafeText(line.text)}) Tj ET`
            )
        ].join("\n");
        const objects = [
            "<< /Type /Catalog /Pages 2 0 R >>",
            "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
            "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
            "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
            `<< /Length ${content.length} >>\nstream\n${content}\nendstream`
        ];
        let pdf = "%PDF-1.4\n";
        const offsets = [0];

        objects.forEach(function (object, index) {
            offsets.push(pdf.length);
            pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
        });

        const xrefOffset = pdf.length;
        pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
        offsets.slice(1).forEach(function (offset) {
            pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
        });
        pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
        return new Blob([pdf], { type: "application/pdf" });
    }

    function createInvoiceDialog() {
        const dialog = document.createElement("dialog");
        dialog.className = "invoice-dialog invoice-pdf-dialog";
        dialog.id = "invoicePdfDialog";
        dialog.setAttribute("aria-labelledby", "invoicePdfTitle");
        dialog.innerHTML = `
            <form method="dialog">
                <div class="dialog-heading">
                    <div>
                        <span class="invoice-company-label">ADMINISTRAÇÃO · ST. ANDREWS</span>
                        <h2 id="invoicePdfTitle">Factura</h2>
                        <p id="invoicePdfDescription">Documento PDF</p>
                    </div>
                    <button class="dialog-close" type="submit" value="close" aria-label="Fechar factura">×</button>
                </div>
                <iframe class="invoice-pdf-frame" id="invoicePdfFrame" title="Pré-visualização da factura"></iframe>
                <div class="dialog-actions">
                    <a class="button button-secondary" id="downloadInvoicePdf" download>Descarregar PDF</a>
                    <button class="button button-secondary" type="submit" value="close">Fechar</button>
                </div>
            </form>
        `;
        document.body.append(dialog);
        return dialog;
    }

    const invoiceDialog = createInvoiceDialog();
    const pdfFrame = invoiceDialog.querySelector("#invoicePdfFrame");
    const downloadLink = invoiceDialog.querySelector("#downloadInvoicePdf");
    let currentPdfUrl = null;

    function releasePdf() {
        const previousUrl = currentPdfUrl;
        currentPdfUrl = null;
        pdfFrame.removeAttribute("srcdoc");
        pdfFrame.src = "about:blank";
        downloadLink.removeAttribute("href");
        downloadLink.removeAttribute("download");
        if (previousUrl) window.setTimeout(() => URL.revokeObjectURL(previousUrl), 1000);
    }

    function openInvoice(row) {
        const invoice = getInvoice(row);
        if (!invoice) return;

        releasePdf();
        document.getElementById("invoicePdfTitle").textContent = invoice.number;
        pdfFrame.title = `Pré-visualização da factura ${invoice.number}`;
        downloadLink.download = `${invoice.number}.pdf`;
        currentPdfUrl = URL.createObjectURL(createInvoicePdf(invoice));
        pdfFrame.srcdoc = createInvoicePreview(invoice);
        downloadLink.href = currentPdfUrl;
        invoiceDialog.showModal();
    }

    function decorateRows() {
        invoiceRows.querySelectorAll("tr").forEach(function (row) {
            const invoice = getInvoice(row);
            if (!invoice) return;
            row.dataset.invoicePdf = "true";
            row.tabIndex = 0;
            row.setAttribute("aria-label", `Abrir factura ${invoice.number} em PDF`);
        });
    }

    invoiceDialog.addEventListener("close", releasePdf);

    invoiceRows.addEventListener("click", function (event) {
        const row = event.target.closest("tr[data-invoice-pdf]");
        if (!row || event.target.closest('input[type="checkbox"]')) return;
        if (event.target.closest("a")) event.preventDefault();
        openInvoice(row);
    });

    invoiceRows.addEventListener("keydown", function (event) {
        const row = event.target.closest("tr[data-invoice-pdf]");
        if (event.target !== row || (event.key !== "Enter" && event.key !== " ")) return;
        event.preventDefault();
        openInvoice(row);
    });

    decorateRows();
    new MutationObserver(decorateRows).observe(invoiceRows, { childList: true });
})();
