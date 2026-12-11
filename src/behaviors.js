import { COURSES } from './data/sample.js';
import { KEYS, readStored, writeStored } from './data/store.js';

// Page interactions ported from the original design prototypes.
// Each function receives `on` (an AbortSignal-bound addEventListener) and `navigate`.

export function landing({ on, navigate }) {
      // Mobile navigation toggle
      var toggleBtn = document.getElementById('mobile-menu-toggle');
      var drawer = document.getElementById('mobile-nav-drawer');
      var menuIcon = document.getElementById('mobile-menu-icon');

      if (toggleBtn && drawer && menuIcon) {
        on(toggleBtn, 'click', function () {
          var isHidden = drawer.classList.contains('hidden');
          drawer.classList.toggle('hidden');
          toggleBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
          menuIcon.textContent = isHidden ? 'close' : 'menu';
        });

        var navLinks = drawer.querySelectorAll('.mobile-nav-link');
        navLinks.forEach(function (link) {
          on(link, 'click', function () {
            drawer.classList.add('hidden');
            toggleBtn.setAttribute('aria-expanded', 'false');
            menuIcon.textContent = 'menu';
          });
        });
      }

      // Interactive trainer approval button in Feature 4 mockup
      var editDraftBtn = Array.prototype.find.call(document.querySelectorAll('button'), function (b) { return b.textContent.trim() === 'Edit Draft'; });
      if (editDraftBtn) on(editDraftBtn, 'click', function () { navigate('/signin'); });

      var approveBtn = document.getElementById('approve-mcq-btn');
      if (approveBtn) {
        on(approveBtn, 'click', function () {
          var approved = approveBtn.getAttribute('data-approved') === 'true';
          if (!approved) {
            approveBtn.setAttribute('data-approved', 'true');
            approveBtn.textContent = 'Approved & Published';
            approveBtn.classList.remove('bg-light-primary', 'hover:bg-electric-blue');
            approveBtn.classList.add('bg-success-green', 'text-on-success-green');
          } else {
            approveBtn.setAttribute('data-approved', 'false');
            approveBtn.textContent = 'Approve & Publish';
            approveBtn.classList.remove('bg-success-green', 'text-on-success-green');
            approveBtn.classList.add('bg-light-primary', 'hover:bg-electric-blue');
          }
        });
      }

      // Subtle scroll-reveal for sections below the fold
      var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!prefersReduced && 'IntersectionObserver' in window) {
        var revealSections = document.querySelectorAll('.reveal-section');
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.remove('is-pending');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.08 });

        revealSections.forEach(function (section) {
          var rect = section.getBoundingClientRect();
          if (rect.top > window.innerHeight) {
            section.classList.add('is-pending');
            observer.observe(section);
          }
        });
      }
}

export function signIn({ on, navigate }) {
      var tabSignIn = document.getElementById('tab-signin');
      var tabSignUp = document.getElementById('tab-signup');
      var heading = document.getElementById('auth-heading');
      var subheading = document.getElementById('auth-subheading');
      var roleField = document.getElementById('role-field');
      var submitBtn = document.getElementById('submit-auth-btn');
      var googleText = document.getElementById('google-btn-text');

      function setMode(mode) {
        if (mode === 'signin') {
          tabSignIn.classList.add('bg-light-surface-container-lowest', 'text-midnight-navy', 'shadow-sm');
          tabSignUp.classList.remove('bg-light-surface-container-lowest', 'text-midnight-navy', 'shadow-sm');
          heading.textContent = 'Welcome back';
          subheading.textContent = 'Sign in with your Google account or official credentials.';
          roleField.classList.add('hidden');
          roleField.classList.remove('flex');
          submitBtn.textContent = 'Sign In to Workspace';
          googleText.textContent = 'Continue with Google';
        } else {
          tabSignUp.classList.add('bg-light-surface-container-lowest', 'text-midnight-navy', 'shadow-sm');
          tabSignIn.classList.remove('bg-light-surface-container-lowest', 'text-midnight-navy', 'shadow-sm');
          heading.textContent = 'Create your account';
          subheading.textContent = 'Get started with Google or register your official email.';
          roleField.classList.remove('hidden');
          roleField.classList.add('flex');
          submitBtn.textContent = 'Create Account';
          googleText.textContent = 'Sign up with Google';
        }
      }

      on(tabSignIn, 'click', function () { setMode('signin'); });
      on(tabSignUp, 'click', function () { setMode('signup'); });

      // Password reveal toggle
      var togglePw = document.getElementById('toggle-password');
      var pwInput = document.getElementById('auth-password');
      var eyeIcon = document.getElementById('password-eye');
      on(togglePw, 'click', function () {
        var isPw = pwInput.type === 'password';
        pwInput.type = isPw ? 'text' : 'password';
        eyeIcon.textContent = isPw ? 'visibility_off' : 'visibility';
        togglePw.setAttribute('aria-label', isPw ? 'Hide password' : 'Show password');
      });

      // Google login interactive feedback
      var googleBtn = document.getElementById('google-login-btn');
      var googleStatus = document.getElementById('google-auth-status');
      on(googleBtn, 'click', function () {
        googleStatus.classList.remove('hidden');
      });

      // Navigation glue: sign in goes to the dashboard, new accounts go to profile setup.
      on(document.getElementById('auth-form'), 'submit', function (e) {
        e.preventDefault();
        var isSignUp = tabSignUp.classList.contains('shadow-sm');
        var role = document.getElementById('auth-role').value;
        if (role === 'trainer' && isSignUp) navigate('/trainer/quiz-studio');
        else navigate(isSignUp ? '/profile-setup' : '/dashboard');
      });
      on(googleBtn, 'click', function () {
        setTimeout(function () { navigate('/profile-setup'); }, 1200);
      });
}

export function profileSetup({ on, navigate }) {
      var chips = document.querySelectorAll('.skill-chip');
      chips.forEach(function (chip) {
        on(chip, 'click', function () {
          var isActive = chip.classList.contains('bg-soft-lavender');
          var text = chip.textContent.replace(' ✓', '');
          if (isActive) {
            chip.classList.remove('bg-soft-lavender', 'border-light-primary', 'text-on-soft-lavender');
            chip.classList.add('bg-light-surface', 'border-light-outline-variant', 'text-light-on-surface');
            chip.textContent = text;
          } else {
            chip.classList.remove('bg-light-surface', 'border-light-outline-variant', 'text-light-on-surface');
            chip.classList.add('bg-soft-lavender', 'border-light-primary', 'text-on-soft-lavender');
            chip.textContent = text + ' ✓';
          }
        });
      });

      var form = document.getElementById('save-profile-btn').closest('form');
      on(form, 'submit', function (e) {
        e.preventDefault();
        navigate('/assessment');
      });
}

export function dashboard({ on, navigate }) {
      var btn = document.getElementById('dash-menu-toggle');
      var nav = document.getElementById('dash-mobile-nav');
      var icon = document.getElementById('dash-menu-icon');
      if (btn && nav && icon) {
        on(btn, 'click', function () {
          var isHidden = nav.classList.contains('hidden');
          nav.classList.toggle('hidden');
          btn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
          icon.textContent = isHidden ? 'close' : 'menu';
        });
      }
}

export function assessment({ on, navigate }) {
      // Runs before the original Next handler: after submitting, the button leads to the skill gap report.
      var submitted = false;
      on(document.getElementById('next-q-btn'), 'click', function (e) {
        var label = document.getElementById('next-q-label');
        if (submitted) {
          e.stopImmediatePropagation();
          navigate('/skill-gap');
          return;
        }
        if (label.textContent.trim() === 'Submit Assessment') {
          submitted = true;
          setTimeout(function () { label.textContent = 'View Skill Gap Analysis'; }, 0);
        }
      });
      var btn = document.getElementById('assess-menu-toggle');
      var nav = document.getElementById('assess-mobile-nav');
      var icon = document.getElementById('assess-menu-icon');
      if (btn && nav && icon) {
        on(btn, 'click', function () {
          var isHidden = nav.classList.contains('hidden');
          nav.classList.toggle('hidden');
          btn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
          icon.textContent = isHidden ? 'close' : 'menu';
        });
      }

      var options = document.querySelectorAll('.assess-option');
      var feedback = document.getElementById('assess-feedback');
      options.forEach(function (opt) {
        on(opt, 'click', function () {
          options.forEach(function (o) {
            o.classList.remove('border-light-primary', 'bg-soft-lavender');
            o.classList.add('border-light-outline-variant', 'bg-light-surface');
          });
          opt.classList.remove('border-light-outline-variant', 'bg-light-surface');
          opt.classList.add('border-light-primary', 'bg-soft-lavender');
          feedback.classList.remove('hidden');
        });
      });

      var questions = [
        'Which sampling approach ensures every subgroup within a heterogeneous population is represented proportionally before stage-two household selection?',
        'In seasonal adjustment of monthly economic time series, why is calendar and trading-day adjustment applied prior to trend-cycle extraction?',
        'Which standard governs the structural exchange of statistical data and metadata across national and international agencies?'
      ];
      var currentIdx = 0;
      var qNum = document.getElementById('q-num');
      var qText = document.getElementById('assess-question-text');
      var bar = document.getElementById('assess-progress-bar');
      var prevBtn = document.getElementById('prev-q-btn');
      var nextBtn = document.getElementById('next-q-btn');
      var nextLabel = document.getElementById('next-q-label');

      function renderQuestion() {
        qNum.textContent = currentIdx + 1;
        qText.textContent = questions[currentIdx];
        bar.style.width = Math.round(((currentIdx + 1) / questions.length) * 100) + '%';
        prevBtn.disabled = currentIdx === 0;
        nextLabel.textContent = currentIdx === questions.length - 1 ? 'Submit Assessment' : 'Next Question';
      }

      on(nextBtn, 'click', function () {
        if (currentIdx < questions.length - 1) {
          currentIdx += 1;
          renderQuestion();
        } else {
          feedback.textContent = 'Assessment submitted! Your competency profile and skill-gap recommendations have been updated.';
          feedback.classList.remove('hidden');
        }
      });

      on(prevBtn, 'click', function () {
        if (currentIdx > 0) {
          currentIdx -= 1;
          renderQuestion();
        }
      });
}

export function skillGap({ on, navigate }) {
      // Mobile nav toggle
      var toggleBtn = document.getElementById('portal-menu-toggle');
      var drawer = document.getElementById('portal-mobile-nav');
      var menuIcon = document.getElementById('portal-menu-icon');

      if (toggleBtn && drawer && menuIcon) {
        on(toggleBtn, 'click', function () {
          var isHidden = drawer.classList.contains('hidden');
          drawer.classList.toggle('hidden');
          toggleBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
          menuIcon.textContent = isHidden ? 'close' : 'menu';
        });
      }

      // Interactive competency filter pills
      var filterBtns = document.querySelectorAll('.gap-filter-btn');
      var rows = document.querySelectorAll('.competency-row');

      filterBtns.forEach(function (btn) {
        on(btn, 'click', function () {
          var filter = btn.getAttribute('data-filter');

          filterBtns.forEach(function (b) {
            b.classList.remove('bg-midnight-navy', 'text-on-midnight-navy');
            b.classList.add('bg-light-surface', 'border', 'border-light-outline-variant', 'text-light-on-surface');
          });
          btn.classList.remove('bg-light-surface', 'border', 'border-light-outline-variant', 'text-light-on-surface');
          btn.classList.add('bg-midnight-navy', 'text-on-midnight-navy');

          rows.forEach(function (row) {
            var status = row.getAttribute('data-status');
            if (filter === 'all' || status === filter) {
              row.classList.remove('hidden');
            } else {
              row.classList.add('hidden');
            }
          });
        });
      });

      // Interactive course start toggle
      var courseBtns = document.querySelectorAll('.course-action-btn');
      var courseIdFor = function (btn) {
        var h3 = btn.closest('article') && btn.closest('article').querySelector('h3');
        var shown = h3 && COURSES.find(function (c) { return c.title === h3.textContent.trim(); });
        var saved = shown && readStored(KEYS.courses, COURSES).find(function (c) { return c.id === shown.id; });
        return saved && saved.status === 'Published' ? shown.id : null;
      };
      var markAdded = function (btn) {
        btn.textContent = 'Added to Active Path';
        btn.classList.remove('bg-light-surface', 'border', 'border-light-outline-variant', 'text-light-on-surface');
        btn.classList.add('bg-success-container', 'text-on-success-container');
      };
      var markUnavailable = function (btn) {
        btn.textContent = 'Not Available';
        btn.disabled = true;
        btn.classList.add('opacity-60', 'cursor-not-allowed');
      };
      var path = readStored(KEYS.path, ['ts-13']);
      courseBtns.forEach(function (btn) {
        if (btn.textContent.trim() === 'Start Course') {
          var id = courseIdFor(btn);
          if (!id) markUnavailable(btn);
          else if (path.indexOf(id) !== -1) markAdded(btn);
        }
        on(btn, 'click', function () {
          var label = btn.textContent.trim();
          if (label === 'Continue Module') return navigate('/courses/ts-13');
          if (label === 'Added to Active Path') {
            var addedId = courseIdFor(btn);
            return addedId && navigate('/courses/' + addedId);
          }
          if (label !== 'Start Course') return;
          var courseId = courseIdFor(btn);
          if (!courseId) return markUnavailable(btn);
          markAdded(btn);
          var current = readStored(KEYS.path, ['ts-13']);
          if (current.indexOf(courseId) === -1) writeStored(KEYS.path, current.concat(courseId));
        });
      });
}

export function quizStudio({ on, navigate }) {
      // Mobile nav toggle
      var toggleBtn = document.getElementById('admin-menu-toggle');
      var drawer = document.getElementById('admin-mobile-nav');
      var menuIcon = document.getElementById('admin-menu-icon');

      if (toggleBtn && drawer && menuIcon) {
        on(toggleBtn, 'click', function () {
          var isHidden = drawer.classList.contains('hidden');
          drawer.classList.toggle('hidden');
          toggleBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
          menuIcon.textContent = isHidden ? 'close' : 'menu';
        });
      }

      // Interactive trainer approval workflow
      function updateCounts() {
        var cards = document.querySelectorAll('.mcq-card');
        var pending = 0;
        var approved = 0;
        cards.forEach(function (card) {
          if (card.getAttribute('data-status') === 'approved') {
            approved += 1;
          } else {
            pending += 1;
          }
        });
        document.getElementById('pending-count').textContent = pending;
        document.getElementById('approved-count').textContent = approved;
        document.getElementById('publish-count-btn').textContent = approved;
      }

      var cards = Array.prototype.slice.call(document.querySelectorAll('.mcq-card'));

      function setApproved(card, approved) {
        var badge = card.querySelector('.status-badge');
        var btn = card.querySelector('.approve-mcq-btn');
        card.setAttribute('data-status', approved ? 'approved' : 'pending');
        badge.textContent = approved ? 'Approved' : 'Pending Review';
        badge.classList.toggle('bg-warning-container', !approved);
        badge.classList.toggle('text-on-warning-container', !approved);
        badge.classList.toggle('bg-success-container', approved);
        badge.classList.toggle('text-on-success-container', approved);
        btn.textContent = approved ? 'Approved ✓' : 'Approve Question';
        btn.classList.toggle('bg-light-primary', !approved);
        btn.classList.toggle('text-light-on-primary', !approved);
        btn.classList.toggle('hover:bg-electric-blue', !approved);
        btn.classList.toggle('bg-success-container', approved);
        btn.classList.toggle('text-on-success-container', approved);
      }

      // Saved review state, keyed by card position: { status: {i: 'approved'|'pending'}, stems: {i: text} }
      function saveCard(i, field, value) {
        var saved = readStored(KEYS.quiz, {});
        saved[field] = Object.assign({}, saved[field]);
        saved[field][i] = value;
        writeStored(KEYS.quiz, saved);
      }

      var savedQuiz = readStored(KEYS.quiz, {});
      cards.forEach(function (card, i) {
        var status = savedQuiz.status && savedQuiz.status[i];
        if (status) setApproved(card, status === 'approved');
        var stem = savedQuiz.stems && savedQuiz.stems[i];
        if (stem) {
          var stemEl = card.querySelector('.question-stem');
          stemEl.textContent = stem;
          stemEl.classList.add('whitespace-pre-line');
        }
      });
      updateCounts();

      cards.forEach(function (card, i) {
        on(card.querySelector('.approve-mcq-btn'), 'click', function () {
          var approved = card.getAttribute('data-status') !== 'approved';
          setApproved(card, approved);
          saveCard(i, 'status', approved ? 'approved' : 'pending');
          updateCounts();
        });

        var editBtn = card.querySelector('.edit-mcq-btn');
        on(editBtn, 'click', function () {
          var stem = card.querySelector('.question-stem');
          var editing = stem.getAttribute('contenteditable') === 'true';
          stem.setAttribute('contenteditable', editing ? 'false' : 'true');
          stem.classList.toggle('ring-2', !editing);
          stem.classList.toggle('ring-light-primary', !editing);
          stem.classList.toggle('rounded', !editing);
          stem.classList.toggle('p-2', !editing);
          editBtn.textContent = editing ? 'Edited ✓' : 'Save Edit';
          stem.classList.add('whitespace-pre-line');
          if (editing) saveCard(i, 'stems', stem.innerText.trim());
          else stem.focus();
        });
      });

      // Publish approved questions
      var publishBtn = document.getElementById('publish-approved-btn');
      if (publishBtn) {
        on(publishBtn, 'click', function () {
          var label = publishBtn.querySelector('span:last-child');
          var original = label.innerHTML;
          var count = document.querySelectorAll('.mcq-card[data-status="approved"]').length;
          label.textContent = count ? 'Published ' + count + ' to Course Bank ✓' : 'Approve a question first';
          publishBtn.disabled = true;
          setTimeout(function () {
            label.innerHTML = original;
            document.getElementById('publish-count-btn').textContent = document.querySelectorAll('.mcq-card[data-status="approved"]').length;
            publishBtn.disabled = false;
          }, 2000);
        });
      }

      // Source document upload
      var browseBtn = Array.prototype.find.call(document.querySelectorAll('button'), function (b) { return b.textContent.trim() === 'Browse Files'; });
      if (browseBtn) {
        var fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = '.pdf,.docx,.txt';
        fileInput.className = 'hidden';
        browseBtn.after(fileInput);
        on(browseBtn, 'click', function () { fileInput.click(); });
        on(fileInput, 'change', function () {
          var file = fileInput.files && fileInput.files[0];
          if (!file) return;
          var nameEl = Array.prototype.find.call(document.querySelectorAll('p.truncate'), function (p) { return /\.(pdf|docx|txt)$/i.test(p.textContent.trim()); });
          if (nameEl) nameEl.textContent = file.name;
          browseBtn.textContent = 'Replace File';
        });
      }

      // Generate button feedback
      var genBtn = document.getElementById('generate-drafts-btn');
      if (genBtn) {
        on(genBtn, 'click', function () {
          var label = genBtn.querySelector('span:last-child');
          var original = label.textContent;
          label.textContent = 'Drafts Updated (Ready for Review)';
          setTimeout(function () {
            label.textContent = original;
          }, 1800);
        });
      }
}
