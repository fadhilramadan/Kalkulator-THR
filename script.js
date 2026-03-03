/* ============================================================
   THR Calculator — Bento Glassmorphism JS
   ============================================================ */

(function () {
    'use strict';

    // ── DOM References ──
    const $ = (sel) => document.querySelector(sel);
    const empNameInput = $('#empName');
    const joinDateInput = $('#joinDate');
    const hariRayaInput = $('#hariRayaDate');
    const gajiPokokInput = $('#gajiPokok');
    const tunjanganInput = $('#tunjanganTetap');
    const btnCalculate = $('#btnCalculate');
    const resultCard = $('#resultCard');
    const resultAmount = $('#resultAmount');
    const resultDetails = $('#resultDetails');
    const breakdownCard = $('#breakdownCard');
    const breakdownGrid = $('#breakdownGrid');
    const btnPrint = $('#btnPrint');

    // ── Helpers ──
    function formatRupiah(num) {
        if (isNaN(num) || num === null) return '0';
        return Math.round(num).toLocaleString('id-ID');
    }

    function parseCurrency(str) {
        if (!str) return 0;
        const cleaned = str.replace(/[^\d]/g, '');
        return parseInt(cleaned, 10) || 0;
    }

    function liveCurrencyFormat(input) {
        input.addEventListener('input', function () {
            const pos = this.selectionStart;
            const oldLen = this.value.length;
            const raw = parseCurrency(this.value);
            if (raw === 0) {
                this.value = '';
                return;
            }
            this.value = raw.toLocaleString('id-ID');
            const diff = this.value.length - oldLen;
            this.setSelectionRange(pos + diff, pos + diff);
        });
    }

    function completeMonths(startDate, endDate) {
        if (endDate <= startDate) return 0;
        let months = (endDate.getFullYear() - startDate.getFullYear()) * 12 + (endDate.getMonth() - startDate.getMonth());
        if (endDate.getDate() < startDate.getDate()) months--;
        return Math.max(0, months);
    }

    function setDefaults() {
        // Set default Hari Raya Idul Fitri to 2026-03-21
        hariRayaInput.value = '2026-03-21';
    }

    // ── Validation ──
    function validate() {
        let valid = true;
        const fields = [empNameInput, joinDateInput, hariRayaInput, gajiPokokInput];

        fields.forEach((f) => {
            f.classList.remove('invalid');
            if (!f.value || (f === gajiPokokInput && parseCurrency(f.value) === 0)) {
                f.classList.add('invalid');
                valid = false;
            }
        });

        if (joinDateInput.value && hariRayaInput.value) {
            const join = new Date(joinDateInput.value);
            const hr = new Date(hariRayaInput.value);
            if (hr <= join) {
                hariRayaInput.classList.add('invalid');
                valid = false;
            }
        }
        return valid;
    }

    // ── Core Calculation ──
    function calculate() {
        const empName = empNameInput.value.trim();
        const joinDate = new Date(joinDateInput.value);
        const hariRaya = new Date(hariRayaInput.value);
        const gajiPokok = parseCurrency(gajiPokokInput.value);
        const tunjangan = parseCurrency(tunjanganInput.value);

        const totalUpah = gajiPokok + tunjangan;
        const fullMonths = completeMonths(joinDate, hariRaya);
        const monthsUsed = Math.min(fullMonths, 12);

        let thr = 0;
        let method = '';

        if (fullMonths >= 12) {
            thr = totalUpah;
            method = 'penuh';
        } else if (fullMonths >= 1) {
            thr = (monthsUsed / 12) * totalUpah;
            method = 'proporsional';
        } else {
            thr = 0;
            method = 'belum-memenuhi';
        }

        return { empName, gajiPokok, tunjangan, totalUpah, fullMonths, monthsUsed, thr: Math.round(thr), method };
    }

    // ── Render ──
    function renderResult(data) {
        // Show Bento cards
        resultCard.classList.remove('hide-bento');
        breakdownCard.classList.remove('hide-bento');

        // Re-trigger animation
        resultCard.classList.remove('show-bento');
        breakdownCard.classList.remove('show-bento');
        void resultCard.offsetWidth;
        resultCard.classList.add('show-bento');
        breakdownCard.classList.add('show-bento');

        animateValue(resultAmount, data.thr);

        if (data.method === 'penuh') {
            resultDetails.innerHTML = `Masa kerja <strong>${data.fullMonths} bulan</strong>.<br>Mendapatkan 1 bulan upah penuh.`;
        } else if (data.method === 'proporsional') {
            resultDetails.innerHTML = `Masa kerja <strong>${data.fullMonths} bulan</strong>.<br>Mendapatkan proporsional ${data.monthsUsed}/12 dari upah.`;
        } else {
            resultDetails.innerHTML = `Masa kerja kurang dari 1 bulan.<br>Belum memenuhi syarat.`;
        }

        renderBreakdown(data);
    }

    function renderBreakdown(data) {
        const rpTunjangan = formatRupiah(data.tunjangan);
        const totalStr = formatRupiah(data.thr);
        const methodStr = data.method === 'penuh' ? '1 × Upah' : data.method === 'proporsional' ? `${data.monthsUsed}/12 × Upah` : '-';

        const rows = [
            { label: 'Gaji Pokok', value: `Rp ${formatRupiah(data.gajiPokok)}` },
            ...(data.tunjangan > 0 ? [{ label: 'Tunjangan Tetap', value: `Rp ${rpTunjangan}` }] : []),
            { label: 'Total Upah', value: `Rp ${formatRupiah(data.totalUpah)}` },
            { label: 'Masa Kerja', value: `${data.fullMonths} Bulan` },
            { label: 'Perhitungan', value: methodStr },
            { label: 'THR Bersih', value: `Rp ${totalStr}`, isTotal: true },
        ];

        breakdownGrid.innerHTML = '';
        rows.forEach((r, i) => {
            const row = document.createElement('div');
            row.className = `breakdown-row ${r.isTotal ? 'total' : ''}`;
            row.style.animationDelay = `${i * 0.08}s`;
            row.innerHTML = `<span class="b-label">${r.label}</span><span class="b-value">${r.value}</span>`;
            breakdownGrid.appendChild(row);
        });

        renderReceipt(data, rows);
    }

    function renderReceipt(data, layoutRows) {

        // Render Name block
        const nameBlock = $('#receiptName');
        nameBlock.innerHTML = `Diberikan Kepada:<br><strong>${data.empName.toUpperCase()}</strong>`;

        const rGrid = $('#receiptGrid');
        rGrid.innerHTML = '';
        layoutRows.forEach(r => {
            const row = document.createElement('div');
            row.className = `receipt-row ${r.isTotal ? 'total' : ''}`;
            row.innerHTML = `<span class="r-label">${r.label}</span><span class="r-value">${r.value}</span>`;
            rGrid.appendChild(row);
        });

        const todayStr = new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeStyle: 'short' }).format(new Date());
        $('#receiptDate').textContent = `${todayStr}`;
    }

    function animateValue(el, target) {
        const duration = 800;
        const start = performance.now();

        function step(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 4); // ease out quart
            const current = Math.round(target * ease);
            el.textContent = formatRupiah(current);

            if (progress < 1) requestAnimationFrame(step);
            else el.textContent = formatRupiah(target);
        }
        requestAnimationFrame(step);
    }

    // ── Events ──
    btnCalculate.addEventListener('click', function () {
        if (!validate()) return;
        renderResult(calculate());
    });

    btnPrint.addEventListener('click', async function () {
        const originalText = btnPrint.innerHTML;
        btnPrint.innerHTML = '<span style="font-size: 13px; font-weight: 600;">Menyiapkan...</span>';
        btnPrint.disabled = true;

        try {
            const receiptElem = $('#receiptTemplate');

            // Bring it back to view layout temporarily to capture
            receiptElem.parentElement.style.top = '0';
            receiptElem.parentElement.style.left = '0';
            receiptElem.parentElement.style.zIndex = '-999';

            const canvas = await html2canvas(receiptElem, {
                scale: 2,
                backgroundColor: '#ffffff'
            });

            // Hide it again
            receiptElem.parentElement.style.top = '-9999px';
            receiptElem.parentElement.style.left = '-9999px';

            const image = canvas.toDataURL("image/png");

            const link = document.createElement('a');
            link.href = image;
            link.download = `Resi_THR_${new Date().getTime()}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (err) {
            console.error('Gagal mengekspor gambar:', err);
            alert('Tidak dapat membuat file JPG/PNG resi saat ini.');
        } finally {
            btnPrint.innerHTML = originalText;
            btnPrint.disabled = false;
        }
    });

    liveCurrencyFormat(gajiPokokInput);
    liveCurrencyFormat(tunjanganInput);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') btnCalculate.click();
    });

    [empNameInput, joinDateInput, hariRayaInput, gajiPokokInput].forEach(inp => {
        inp.addEventListener('focus', () => inp.classList.remove('invalid'));
    });

    setDefaults();
})();
