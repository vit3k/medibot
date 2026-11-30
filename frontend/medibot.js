document.addEventListener('DOMContentLoaded', function () {

    // Set up login show/hide password
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.getElementById('togglePassword');
    const toggleIcon = document.getElementById('togglePasswordIcon');
    if (passwordInput && toggleBtn && toggleIcon) {
        toggleBtn.addEventListener('click', function () {
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                toggleIcon.classList.remove('bi-eye');
                toggleIcon.classList.add('bi-eye-slash');
            } else {
                passwordInput.type = 'password';
                toggleIcon.classList.remove('bi-eye-slash');
                toggleIcon.classList.add('bi-eye');
            }
        });
    }

    // Set up datepicker for start_time
    const startTimeInput = document.getElementById('start_time');
    if (startTimeInput) {
        $(startTimeInput).datepicker({
            format: 'yyyy-mm-dd',
            language: 'pl',
            autoclose: true,
            todayHighlight: true
        });
        // Set default value to start_time from URL if present, otherwise today
        const urlParams = new URLSearchParams(window.location.search);
        const startTimeParam = urlParams.get('start_time');
        if (startTimeParam) {
            startTimeInput.value = startTimeParam;
            $(startTimeInput).datepicker('update', startTimeParam);
        } else if (!startTimeInput.value) {
            const today = new Date();
            const yyyy = today.getFullYear();
            const mm = String(today.getMonth() + 1).padStart(2, '0');
            const dd = String(today.getDate()).padStart(2, '0');
            const todayStr = `${yyyy}-${mm}-${dd}`;
            startTimeInput.value = todayStr;
            $(startTimeInput).datepicker('update', todayStr);
        }

        // Always show datepicker on input focus (mobile-friendly)
        startTimeInput.addEventListener('click', function () {
            $(startTimeInput).datepicker('show');
        });
    }

    // Set up datepicker for end_time
    const endTimeInput = document.getElementById('end_time');
    if (endTimeInput) {
        $(endTimeInput).datepicker({
            format: 'yyyy-mm-dd',
            language: 'pl',
            autoclose: true,
            clearBtn: true,
            toggleActive: true,
            todayHighlight: true
        });
        // Set default value to end_time from URL if present
        const urlParams = new URLSearchParams(window.location.search);
        const endTimeParam = urlParams.get('end_time');
        if (endTimeParam) {
            endTimeInput.value = endTimeParam;
            $(endTimeInput).datepicker('update', endTimeParam);
        }

        // Always show datepicker on input focus (mobile-friendly)
        endTimeInput.addEventListener('click', function () {
            $(endTimeInput).datepicker('show');
        });
    }

    // Remove empty end_time from form before submit
    const searchForm = document.getElementById('search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', function (e) {
            const endTimeInput = document.getElementById('end_time');
            if (endTimeInput && !endTimeInput.value) {
                endTimeInput.removeAttribute('name');
            }

            // Remove hour range inputs if they have default values (0-24)
            const startHourInput = document.getElementById('start_hour');
            const endHourInput = document.getElementById('end_hour');
            if (startHourInput && endHourInput &&
                startHourInput.value == '0' && endHourInput.value == '24') {
                startHourInput.removeAttribute('name');
                endHourInput.removeAttribute('name');
            }
        });
    }

    // Full-screen loading overlay shown while the next page is being loaded
    const loadingOverlay = document.createElement('div');
    loadingOverlay.id = 'loading-overlay';
    loadingOverlay.setAttribute('role', 'status');
    loadingOverlay.setAttribute('aria-live', 'polite');
    loadingOverlay.innerHTML =
        '<div class="loading-box">' +
        '<div class="spinner-border text-primary" aria-hidden="true"></div>' +
        '<div class="loading-text">Ładowanie…</div>' +
        '</div>';
    document.body.appendChild(loadingOverlay);

    function showLoadingOverlay(text) {
        loadingOverlay.querySelector('.loading-text').textContent = text || 'Ładowanie…';
        loadingOverlay.classList.add('show');
    }

    function hideLoadingOverlay() {
        loadingOverlay.classList.remove('show');
    }

    // Show overlay on submit of any valid form
    document.addEventListener('submit', function (e) {
        const form = e.target;
        if (e.defaultPrevented || !form.checkValidity()) return;
        const submitter = e.submitter;
        const text = (submitter && submitter.dataset.loadingText) || form.dataset.loadingText;
        showLoadingOverlay(text);
    });

    // Show overlay on clicks of same-origin links that navigate to another page
    document.addEventListener('click', function (e) {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const a = e.target.closest('a[href]');
        if (!a || a.target === '_blank' || a.hasAttribute('download') || a.dataset.bsToggle) return;
        const url = new URL(a.href, window.location.href);
        if (url.origin !== window.location.origin) return;
        if (url.pathname === window.location.pathname && url.search === window.location.search && url.hash) return;
        showLoadingOverlay(a.dataset.loadingText);
    });

    // Hide overlay when the page is restored from back-forward cache
    window.addEventListener('pageshow', function () {
        hideLoadingOverlay();
    });

    const slider = document.getElementById('hour-range-slider');
    if (slider) {
        var inputFrom = document.getElementById('start_hour');
        var inputTo = document.getElementById('end_hour');

        // Get initial values from the hidden inputs (set by backend)
        var initialFrom = parseInt(inputFrom.value) || 0;
        var initialTo = parseInt(inputTo.value) || 24;

        noUiSlider.create(slider, {
            start: [initialFrom, initialTo],
            connect: true,
            step: 1,
            range: {
                'min': 0,
                'max': 24
            },
            tooltips: [true, true],
            format: {
                to: function (value) {
                    var h = Math.floor(value);
                    return (h < 10 ? '0' : '') + h + ':00';
                },
                from: function (value) {
                    return Number(value.replace(':00', ''));
                }
            }
        });

        slider.noUiSlider.on('update', function (values, handle) {
            inputFrom.value = parseInt(values[0]);
            inputTo.value = parseInt(values[1]);
        });
    }

    Tags.init("select");

});

