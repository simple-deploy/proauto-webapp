    /* ── SPA ROUTING ── */
    function go(id) {
      document.querySelectorAll('.page').forEach(p => p.classList.remove('on'));
      document.getElementById('page-' + id).classList.add('on');
      document.querySelectorAll('.nav-links a').forEach(a => a.classList.toggle('active', a.getAttribute('data-p') === id));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (document.getElementById('navLinks').classList.contains('open')) toggleNav();
    }
    function toggleNav() { document.getElementById('navLinks').classList.toggle('open') }

    /* ── SCROLL NAV ── */
    window.addEventListener('scroll', () => {
      document.getElementById('nav').style.padding = window.scrollY > 50 ? '.65rem 5vw' : '.95rem 5vw';
    });

    /* ── DATE PILLS ── */
    (function () {
      const c = document.getElementById('dateRow');
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const mons = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const today = new Date(); let added = 0; let offset = 1;
      while (added < 10) {
        const d = new Date(today); d.setDate(today.getDate() + offset++);
        if (d.getDay() === 0) { continue; } // no Sunday
        const el = document.createElement('div');
        el.className = 'dpill';
        el.innerHTML = `<div class="dpill-day">${days[d.getDay()]}</div><div class="dpill-num">${d.getDate()}</div><div class="dpill-mon">${mons[d.getMonth()]}</div>`;
        el.onclick = function () { document.querySelectorAll('.dpill').forEach(x => x.classList.remove('sel')); this.classList.add('sel'); };
        c.appendChild(el); added++;
      }
    })();

    /* ── TIME ── */
    function pickTime(el) { document.querySelectorAll('.tpill').forEach(x => x.classList.remove('sel')); el.classList.add('sel'); }

    /* ── SUBMIT ── */
    function submitForm() {
      const req = ['fn', 'ln', 'ph', 'em', 'vmake', 'vmodel', 'vyear', 'vreg', 'svc', 'desc'];
      let ok = true;
      req.forEach(id => {
        const el = document.getElementById(id);
        if (!el.value.trim()) { el.style.borderColor = '#d92b2b'; ok = false; }
        else el.style.borderColor = '';
      });
      if (!document.getElementById('tc').checked) {
        alert('Please agree to the Terms & Conditions to proceed.'); return;
      }
      if (!document.querySelector('.dpill.sel')) { alert('Please select a preferred date.'); return; }
      if (!document.querySelector('.tpill.sel')) { alert('Please select a drop-off time.'); return; }
      if (!ok) { alert('Please fill in all required fields (marked with *).'); return; }

      const btn = document.querySelector('.submit-btn');
      btn.textContent = 'Sending...'; btn.disabled = true;

      const datePill = document.querySelector('.dpill.sel');
      const dDay = datePill.querySelector('.dpill-day').innerText;
      const dNum = datePill.querySelector('.dpill-num').innerText;
      const dMon = datePill.querySelector('.dpill-mon').innerText;

      const payload = {
        fn: document.getElementById('fn').value,
        ln: document.getElementById('ln').value,
        ph: document.getElementById('ph').value,
        em: document.getElementById('em').value,
        vmake: document.getElementById('vmake').value,
        vmodel: document.getElementById('vmodel').value,
        vyear: document.getElementById('vyear').value,
        vreg: document.getElementById('vreg').value,
        vodo: document.getElementById('vodo').value || '',
        vcolour: document.getElementById('vcolour').value || '',
        svc: document.getElementById('svc').value,
        desc: document.getElementById('desc').value,
        date: dDay + ' ' + dNum + ' ' + dMon,
        time: document.querySelector('.tpill.sel').innerText,
        ref: document.getElementById('ref').value || '',
        extra: document.getElementById('extra').value || ''
      };

      // Google Apps Script Web App URL
      const scriptURL = 'https://script.google.com/macros/s/AKfycbwI0b_SmjUSUXbq8ei5bXKFg410-HeY7NOMmYm1VWWMHk6pZgerMG1lPkyrkCSfwG-m/exec';

      fetch(scriptURL, {
        method: 'POST',
        body: JSON.stringify(payload),
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        }
      })
        .then(response => {
          btn.style.display = 'none';
          const s = document.getElementById('successBox');
          s.classList.add('on');
          s.scrollIntoView({ behavior: 'smooth', block: 'center' });
        })
        .catch(error => {
          console.error('Error!', error.message);
          btn.textContent = '⚡ Confirm Booking Request';
          btn.disabled = false;
          alert('Oops! There was a problem submitting your request. Please check your internet connection or try again later.');
        });
    }
