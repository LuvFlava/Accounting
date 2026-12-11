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
            documentType: row.dataset.documentType === "receipt" ? "receipt" : "invoice",
            receiptNumber: row.dataset.receiptNumber?.trim() || "",
            clientName: clientDetails?.childNodes[0]?.textContent.trim() || "Cliente",
            email: clientDetails?.querySelector("small")?.textContent.trim() || "",
            amount: amountCell?.textContent.trim() || "",
            status,
            dueDate: cells[5]?.textContent.trim() || "Não indicada",
            paymentDate: row.dataset.paymentDate?.trim() || "Não indicada",
            paymentMethod: row.dataset.paymentMethod?.trim() || "Não indicada",
            description: row.dataset.description?.trim() || "Serviços profissionais (demonstração)"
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

    function createInvoicePdf(invoice) {
        const amount = invoice.amount || "Nao indicado";
        const companyName = window.finoraAuth?.isDemo ? "Empresa de demonstração" : "St. Andrews";
        const isReceipt = invoice.documentType === "receipt";
        const documentType = isReceipt ? "RECIBO DE PAGAMENTO" : "FACTURA";
        const documentNumber = isReceipt ? invoice.receiptNumber || invoice.number : invoice.number;
        const lines = [
            { text: "FINORA", size: 23, x: 48, y: 798, color: "1 1 1" },
            { text: documentType, size: 10, x: 420, y: 799, color: "1 1 1" },
            { text: "DOCUMENTO DE DEMONSTRACAO", size: 8, x: 48, y: 778, color: "0.78 0.86 0.93" },
            { text: documentNumber, size: 11, x: 420, y: 778, color: "1 1 1" },
            { text: pdfSafeText(companyName).toLocaleUpperCase(), size: 9, x: 48, y: 735, color: "0.04 0.18 0.32" },
            { text: "FACTURAR A", size: 8, x: 48, y: 691, color: "0.39 0.44 0.51" },
            { text: invoice.clientName, size: 14, x: 48, y: 671, color: "0.10 0.15 0.22" },
            { text: invoice.email || "Nao indicado", size: 9, x: 48, y: 653, color: "0.39 0.44 0.51" },
            { text: isReceipt ? "DETALHES DO RECIBO" : "DETALHES DA FACTURA", size: 8, x: 350, y: 691, color: "0.39 0.44 0.51" },
            { text: isReceipt ? `Factura: ${invoice.number}` : `Estado: ${invoice.status}`, size: 9, x: 350, y: 671, color: "0.10 0.15 0.22" },
            { text: isReceipt ? `Data de pagamento: ${invoice.paymentDate}` : `Vencimento: ${invoice.dueDate}`, size: 9, x: 350, y: 653, color: "0.10 0.15 0.22" },
            ...(isReceipt ? [{ text: `Metodo: ${invoice.paymentMethod}`, size: 9, x: 350, y: 635, color: "0.10 0.15 0.22" }] : []),
            { text: "DESCRICAO", size: 8, x: 60, y: 600, color: "0.39 0.44 0.51" },
            { text: "QTD.", size: 8, x: 348, y: 600, color: "0.39 0.44 0.51" },
            { text: "PRECO UNITARIO", size: 8, x: 394, y: 600, color: "0.39 0.44 0.51" },
            { text: "TOTAL", size: 8, x: 505, y: 600, color: "0.39 0.44 0.51" },
            { text: invoice.description, size: 9, x: 60, y: 569, color: "0.10 0.15 0.22" },
            { text: "1", size: 9, x: 352, y: 569, color: "0.10 0.15 0.22" },
            { text: amount, size: 9, x: 394, y: 569, color: "0.10 0.15 0.22" },
            { text: amount, size: 9, x: 495, y: 569, color: "0.10 0.15 0.22" },
            { text: "Subtotal", size: 9, x: 390, y: 503, color: "0.39 0.44 0.51" },
            { text: amount, size: 9, x: 490, y: 503, color: "0.10 0.15 0.22" },
            { text: "Impostos", size: 9, x: 390, y: 481, color: "0.39 0.44 0.51" },
            { text: "0.00 Kz", size: 9, x: 490, y: 481, color: "0.10 0.15 0.22" },
            { text: "TOTAL", size: 10, x: 390, y: 449, color: "0.04 0.18 0.32" },
            { text: amount, size: 14, x: 475, y: 447, color: "0.04 0.18 0.32" },
            { text: isReceipt ? "Recibo de demonstracao; nao representa um comprovativo fiscal." : "Este documento e uma demonstracao e nao representa uma factura fiscal.", size: 8, x: 48, y: 80, color: "0.39 0.44 0.51" },
            { text: "Documento digital com texto pesquisavel e compativel com OCR.", size: 8, x: 48, y: 68, color: "0.39 0.44 0.51" },
            { text: "Gerado pela Finora", size: 8, x: 48, y: 48, color: "0.39 0.44 0.51" }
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
                    <div class="dialog-heading-copy">
                        <span class="dialog-heading-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24"><path d="M6 3.5h12v17l-2.5-1.6L13 20.5l-3-1.6-4 1.6z" /><path d="M8.5 9h7m-7 3.5h7m-7 3.5h4" /></svg>
                        </span>
                        <div>
                            <span class="invoice-company-label">ADMINISTRAÇÃO · ST. ANDREWS</span>
                            <h2 id="invoicePdfTitle">Factura</h2>
                            <p id="invoicePdfDescription">PDF com texto pesquisável e compatível com OCR</p>
                        </div>
                    </div>
                    <button class="dialog-close" type="submit" value="close" aria-label="Fechar documento">×</button>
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
        const documentNumber = invoice.documentType === "receipt"
            ? invoice.receiptNumber || invoice.number
            : invoice.number;
        const documentLabel = invoice.documentType === "receipt" ? "Recibo" : "Factura";
        document.getElementById("invoicePdfTitle").textContent = `${documentLabel} ${documentNumber}`;
        pdfFrame.title = `Documento PDF ${documentNumber}`;
        downloadLink.download = `${documentNumber}.pdf`;
        currentPdfUrl = URL.createObjectURL(createInvoicePdf(invoice));
        pdfFrame.src = currentPdfUrl;
        downloadLink.href = currentPdfUrl;
        invoiceDialog.showModal();
    }

    function decorateRows() {
        invoiceRows.querySelectorAll("tr").forEach(function (row) {
            const invoice = getInvoice(row);
            if (!invoice) return;
            row.dataset.invoicePdf = "true";
            row.tabIndex = 0;
            const documentLabel = invoice.documentType === "receipt" ? "recibo" : "factura";
            const documentNumber = invoice.documentType === "receipt"
                ? invoice.receiptNumber || invoice.number
                : invoice.number;
            row.setAttribute("aria-label", `Abrir ${documentLabel} ${documentNumber} em PDF`);
        });
    }

    invoiceDialog.addEventListener("close", releasePdf);

    invoiceRows.addEventListener("click", function (event) {
        const row = event.target.closest("tr[data-invoice-pdf]");
        if (!row || event.target.closest('input[type="checkbox"], .row-menu')) return;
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
