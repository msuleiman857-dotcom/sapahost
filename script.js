// ============================================================
// SapaHost — shared interactions
// ============================================================
(function(){
  "use strict";

  // ---- Sticky nav shadow/blur state ----
  var nav = document.querySelector('.nav');
  if(nav){
    var onScroll = function(){
      if(window.scrollY > 8){ nav.classList.add('is-scrolled'); }
      else{ nav.classList.remove('is-scrolled'); }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive:true });
  }

  // ---- Mark active nav link ----
  var here = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.nav-links a[data-page]').forEach(function(a){
    if(a.getAttribute('data-page') === here){ a.setAttribute('aria-current','page'); }
  });

  // ---- Mobile nav toggle ----
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if(toggle && links){
    toggle.addEventListener('click', function(){
      var open = links.classList.toggle('is-open');
      toggle.classList.toggle('is-active', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    links.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){
        links.classList.remove('is-open');
        toggle.classList.remove('is-active');
        document.body.style.overflow = '';
      });
    });
  }

  // ---- Scroll reveal ----
  var revealables = document.querySelectorAll('.reveal, .reveal-stagger');
  if('IntersectionObserver' in window && revealables.length){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    revealables.forEach(function(el){ io.observe(el); });
  } else {
    revealables.forEach(function(el){ el.classList.add('is-visible'); });
  }

  // ---- Count-up stats ----
  var counters = document.querySelectorAll('[data-count]');
  if(counters.length){
    var animateCount = function(el){
      var target = parseFloat(el.getAttribute('data-count'));
      var decimals = (el.getAttribute('data-count').split('.')[1] || '').length;
      var duration = 1400;
      var start = null;
      var from = 0;
      function step(ts){
        if(!start) start = ts;
        var progress = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var value = from + (target - from) * eased;
        el.textContent = value.toFixed(decimals);
        if(progress < 1){ requestAnimationFrame(step); }
        else{ el.textContent = target.toFixed(decimals); }
      }
      requestAnimationFrame(step);
    };
    if('IntersectionObserver' in window){
      var co = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if(entry.isIntersecting){ animateCount(entry.target); co.unobserve(entry.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach(function(el){ co.observe(el); });
    } else {
      counters.forEach(animateCount);
    }
  }

  // ---- Accordion (FAQ) ----
  document.querySelectorAll('.accordion-item').forEach(function(item){
    var trigger = item.querySelector('.accordion-trigger');
    var panel = item.querySelector('.accordion-panel');
    if(!trigger || !panel) return;
    trigger.addEventListener('click', function(){
      var isOpen = item.classList.contains('is-open');
      item.parentElement.querySelectorAll('.accordion-item').forEach(function(sib){
        sib.classList.remove('is-open');
        sib.querySelector('.accordion-panel').style.maxHeight = null;
        sib.querySelector('.accordion-trigger').setAttribute('aria-expanded','false');
      });
      if(!isOpen){
        item.classList.add('is-open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
        trigger.setAttribute('aria-expanded','true');
      }
    });
  });

  // ---- Ticker: duplicate content for seamless infinite loop ----
  document.querySelectorAll('.ticker-track').forEach(function(track){
    if(track.dataset.cloned) return;
    track.innerHTML += track.innerHTML;
    track.dataset.cloned = 'true';
  });

  // ---- Waitlist form (visual only, no backend) ----
  document.querySelectorAll('[data-waitlist-form]').forEach(function(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var success = form.parentElement.querySelector('.form-success');
      if(input && input.value && input.checkValidity()){
        form.style.display = 'none';
        if(success) success.classList.add('is-visible');
      }
    });
  });

})();
