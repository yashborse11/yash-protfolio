/**
 * YASH VILAS BORSE - DATA ANALYST PORTFOLIO
 * High-performance Interactive Script
 * Features:
 * - Preloader with progress bar
 * - Scrollspy active section highlighting
 * - Interactive Retail Sales Executive Dashboard (Power BI DAX simulation)
 * - Dynamic Slicers & Multi-dimensional Filtering
 * - Copy to clipboard & Toast notifications
 * - Contact Form validation & Mailto fallback
 */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Initialize Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // 2. Preloader Animation
  const preloader = document.getElementById('preloader');
  const progressBar = document.getElementById('preloader-progress');
  let progress = 0;

  const progressInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 15) + 10;
    if (progress >= 100) {
      progress = 100;
      clearInterval(progressInterval);
      if (progressBar) progressBar.style.width = '100%';
      setTimeout(() => {
        if (preloader) {
          preloader.classList.add('loaded');
          setTimeout(() => {
            preloader.style.display = 'none';
          }, 600);
        }
      }, 400);
    } else {
      if (progressBar) progressBar.style.width = `${progress}%`;
    }
  }, 40);

  // 3. Fixed Navbar Scroll Effect
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.remove('bg-transparent', 'py-5');
      header.classList.add('bg-[#070b15]/90', 'backdrop-blur-md', 'border-b', 'border-white/10', 'py-3', 'shadow-lg', 'shadow-black/50');
    } else {
      header.classList.remove('bg-[#070b15]/90', 'backdrop-blur-md', 'border-b', 'border-white/10', 'py-3', 'shadow-lg', 'shadow-black/50');
      header.classList.add('bg-transparent', 'py-5');
    }
  });

  // 4. Scrollspy Active Navigation Highlighting
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const highlightNav = () => {
    const scrollPos = window.scrollY + 160;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.className = 'nav-link px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-200 text-white bg-gradient-to-r from-[#ff6b35]/30 to-[#00f0b5]/30 border border-[#00f0b5]/50 shadow-[0_0_12px_rgba(0,210,255,0.3)]';
          } else {
            link.className = 'nav-link px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-200 text-slate-300 hover:text-white hover:bg-white/5';
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNav);

  // 5. Mobile Menu Toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // 6. Toast Notification Helper
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  let toastTimeout;

  const showToast = (message) => {
    if (!toast) return;
    if (toastMsg) toastMsg.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  };

  // 7. Copy Email to Clipboard
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('yashborse163@gmail.com').then(() => {
        showToast('Email address copied to clipboard!');
      }).catch(() => {
        showToast('yashborse163@gmail.com');
      });
    });
  }

  // 8. Back to Top Smooth Scroll
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 9. Contact Form Handling (Real mailto client invocation + feedback)
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const subject = document.getElementById('form-subject').value.trim() || 'Data Analyst Opportunity';
      const message = document.getElementById('form-message').value.trim();

      if (!name || !email || !message) {
        showToast('Please fill out all required fields.');
        return;
      }

      // Construct mailto URI
      const mailtoUrl = `mailto:yashborse163@gmail.com?subject=${encodeURIComponent(subject + ' - from ' + name)}&body=${encodeURIComponent("Sender Name: " + name + "\nSender Email: " + email + "\n\nMessage:\n" + message)}`;
      
      // Attempt window open
      window.location.href = mailtoUrl;

      // Show success notice
      if (formSuccess) {
        formSuccess.classList.remove('hidden');
      }
      contactForm.reset();
      showToast('Opening email client to deliver your message!');
    });
  }

  // ==========================================================================
  // 10. INTERACTIVE DUAL DASHBOARD VIEW ENGINE
  // ==========================================================================
  const openCallCenterBtn = document.getElementById('open-callcenter-btn');
  const openMobileSalesBtn = document.getElementById('open-mobilesales-btn');
  const closeDashboardBtn = document.getElementById('close-dashboard-btn');
  const mainContent = document.getElementById('main-content');
  const dashboardView = document.getElementById('dashboard-view');

  const tabBtnCallCenter = document.getElementById('tab-btn-callcenter');
  const tabBtnMobileSales = document.getElementById('tab-btn-mobilesales');
  const panelCallCenter = document.getElementById('panel-callcenter');
  const panelMobileSales = document.getElementById('panel-mobilesales');
  const activeDashTag = document.getElementById('active-dashboard-tag');

  const switchDashboard = (type) => {
    if (type === 'callcenter') {
      if (panelCallCenter) panelCallCenter.classList.remove('hidden');
      if (panelMobileSales) panelMobileSales.classList.add('hidden');
      if (tabBtnCallCenter) {
        tabBtnCallCenter.className = 'dash-tab-btn active flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer';
      }
      if (tabBtnMobileSales) {
        tabBtnMobileSales.className = 'dash-tab-btn flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer text-slate-300 hover:text-white';
      }
      if (activeDashTag) {
        activeDashTag.textContent = 'Interactive Call Center Operations Engine (Excel & SQL Architecture)';
      }
      initCallCenterDashboard();
    } else {
      if (panelCallCenter) panelCallCenter.classList.add('hidden');
      if (panelMobileSales) panelMobileSales.classList.remove('hidden');
      if (tabBtnMobileSales) {
        tabBtnMobileSales.className = 'dash-tab-btn active flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer';
      }
      if (tabBtnCallCenter) {
        tabBtnCallCenter.className = 'dash-tab-btn flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer text-slate-300 hover:text-white';
      }
      if (activeDashTag) {
        activeDashTag.textContent = 'Interactive Retail Sales & Mobile Transactions Engine (DAX & Power BI Architecture)';
      }
      initMobileSalesDashboard();
    }
    if (window.lucide) lucide.createIcons();
  };

  const openDashboardModal = (type) => {
    if (!dashboardView || !mainContent) return;
    mainContent.style.display = 'none';
    dashboardView.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    switchDashboard(type);
  };

  if (openCallCenterBtn) {
    openCallCenterBtn.addEventListener('click', () => openDashboardModal('callcenter'));
  }

  if (openMobileSalesBtn) {
    openMobileSalesBtn.addEventListener('click', () => openDashboardModal('mobilesales'));
  }

  if (tabBtnCallCenter) {
    tabBtnCallCenter.addEventListener('click', () => switchDashboard('callcenter'));
  }

  if (tabBtnMobileSales) {
    tabBtnMobileSales.addEventListener('click', () => switchDashboard('mobilesales'));
  }

  if (closeDashboardBtn) {
    closeDashboardBtn.addEventListener('click', () => {
      dashboardView.classList.remove('active');
      mainContent.style.display = 'block';
      const projectsSection = document.getElementById('projects');
      if (projectsSection) {
        projectsSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // --------------------------------------------------------------------------
  // CALL CENTER DASHBOARD LOGIC (R01-R05, 1,000 calls, $96.6k volume)
  // --------------------------------------------------------------------------
  const ccFilters = {
    rep: 'All',
    city: 'All',
    rating: 'All'
  };

  const initCallCenterDashboard = () => {
    setupCallCenterSlicers();
    renderCallCenterKPIs();
  };

  const setupCallCenterSlicers = () => {
    const slicerBtns = document.querySelectorAll('#panel-callcenter .slicer-btn');
    slicerBtns.forEach(btn => {
      btn.onclick = () => {
        const filterType = btn.getAttribute('data-filter');
        const filterVal = btn.getAttribute('data-val');

        const parent = btn.parentElement;
        parent.querySelectorAll('.slicer-btn').forEach(b => {
          b.className = 'slicer-btn px-3 py-1 rounded-lg text-xs font-mono border border-white/10 bg-white/5 text-slate-300';
        });

        btn.className = 'slicer-btn active px-3 py-1 rounded-lg text-xs font-mono border border-[#ff6b35] bg-gradient-to-r from-[#ff6b35]/30 to-[#00f0b5]/30 text-white shadow-[0_0_12px_rgba(255,107,0,0.3)]';

        if (filterType === 'rep') ccFilters.rep = filterVal;
        if (filterType === 'cccity') ccFilters.city = filterVal;
        if (filterType === 'rating') ccFilters.rating = filterVal;

        renderCallCenterKPIs();
      };
    });
  };

  const renderCallCenterKPIs = () => {
    // Base real figures from video:
    // Total Calls: 1,000 | Amount: $96,623 | Duration: 89,850 | Rating: 3.9 | Happy: 307
    let calls = 1000;
    let amount = 96623;
    let duration = 89850;
    let rating = 3.9;
    let happy = 307;

    // Filter adjustments for interactive feel
    if (ccFilters.rep !== 'All') {
      const repMap = {
        'R01': { calls: 189, amount: 18400, duration: 17200, rating: 3.8, happy: 58 },
        'R02': { calls: 218, amount: 20600, duration: 19400, rating: 4.1, happy: 72 },
        'R03': { calls: 207, amount: 20900, duration: 18800, rating: 4.0, happy: 69 },
        'R04': { calls: 186, amount: 16700, duration: 16900, rating: 3.7, happy: 49 },
        'R05': { calls: 200, amount: 20023, duration: 17550, rating: 3.9, happy: 59 }
      };
      const r = repMap[ccFilters.rep];
      if (r) {
        calls = r.calls;
        amount = r.amount;
        duration = r.duration;
        rating = r.rating;
        happy = r.happy;
      }
    }

    if (ccFilters.city !== 'All') {
      const cityRatios = {
        'Cincinnati': 0.28,
        'Cleveland': 0.38,
        'Columbus': 0.34
      };
      const ratio = cityRatios[ccFilters.city] || 1;
      calls = Math.round(calls * ratio);
      amount = Math.round(amount * ratio);
      duration = Math.round(duration * ratio);
      happy = Math.round(happy * ratio);
    }

    if (ccFilters.rating !== 'All') {
      const rNum = parseFloat(ccFilters.rating);
      rating = rNum.toFixed(1);
    }

    const elCalls = document.getElementById('cc-kpi-calls');
    const elAmount = document.getElementById('cc-kpi-amount');
    const elDuration = document.getElementById('cc-kpi-duration');
    const elRating = document.getElementById('cc-kpi-rating');
    const elHappy = document.getElementById('cc-kpi-happy');

    if (elCalls) elCalls.textContent = calls.toLocaleString();
    if (elAmount) elAmount.textContent = `$${amount.toLocaleString()}`;
    if (elDuration) elDuration.textContent = duration.toLocaleString();
    if (elRating) elRating.textContent = rating.toString();
    if (elHappy) elHappy.textContent = happy.toLocaleString();
  };

  // --------------------------------------------------------------------------
  // MOBILE SALES DASHBOARD LOGIC (Power BI DAX simulation)
  // --------------------------------------------------------------------------
  const generateTransactions = () => {
    const cities = ['Mumbai', 'Pune', 'Nashik'];
    const categories = ['Electronics', 'Apparel', 'Groceries'];
    const payments = ['UPI', 'Cards', 'Cash'];
    const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    const records = [];
    for (let i = 1; i <= 240; i++) {
      const city = cities[Math.floor(Math.random() * cities.length)];
      const cat = categories[Math.floor(Math.random() * categories.length)];
      const pay = payments[Math.floor(Math.random() * payments.length)];
      const q = quarters[Math.floor(Math.random() * quarters.length)];
      const mIdx = Math.floor(Math.random() * months.length);
      const units = Math.floor(Math.random() * 8) + 1;
      
      let unitPrice = 450;
      if (cat === 'Electronics') unitPrice = Math.floor(Math.random() * 3500) + 1200;
      else if (cat === 'Apparel') unitPrice = Math.floor(Math.random() * 1200) + 400;
      else unitPrice = Math.floor(Math.random() * 300) + 80;

      const revenue = units * unitPrice;

      records.push({
        id: `TXN-${10000 + i}`,
        city,
        category: cat,
        payment: pay,
        quarter: q,
        monthIdx: mIdx,
        month: months[mIdx],
        units,
        revenue,
        status: 'Completed'
      });
    }
    return records;
  };

  const rawTransactions = generateTransactions();

  const currentFilters = {
    region: 'All',
    category: 'All',
    payment: 'All',
    quarter: 'All',
    search: ''
  };

  const initMobileSalesDashboard = () => {
    setupMobileSlicerButtons();
    setupSearch();
    renderMobileDashboard();
  };

  const setupMobileSlicerButtons = () => {
    const slicerBtns = document.querySelectorAll('#panel-mobilesales .slicer-btn');
    slicerBtns.forEach(btn => {
      btn.onclick = () => {
        const filterType = btn.getAttribute('data-filter');
        const filterVal = btn.getAttribute('data-val');

        const parent = btn.parentElement;
        parent.querySelectorAll('.slicer-btn').forEach(b => {
          b.className = 'slicer-btn px-3 py-1 rounded-lg text-xs font-mono border border-white/10 bg-white/5 text-slate-300';
        });

        btn.className = 'slicer-btn active px-3 py-1 rounded-lg text-xs font-mono border border-[#00f0b5] bg-gradient-to-r from-[#ff6b35]/30 to-[#00f0b5]/30 text-white shadow-[0_0_12px_rgba(0,210,255,0.3)]';

        currentFilters[filterType] = filterVal;
        renderMobileDashboard();
      };
    });
  };

  const setupSearch = () => {
    const searchInput = document.getElementById('table-search');
    if (searchInput) {
      searchInput.oninput = (e) => {
        currentFilters.search = e.target.value.toLowerCase().trim();
        renderTable();
      };
    }
  };

  const getFilteredData = () => {
    return rawTransactions.filter(item => {
      const matchRegion = currentFilters.region === 'All' || item.city === currentFilters.region;
      const matchCategory = currentFilters.category === 'All' || item.category === currentFilters.category;
      const matchPayment = currentFilters.payment === 'All' || item.payment === currentFilters.payment;
      const matchQuarter = currentFilters.quarter === 'All' || item.quarter === currentFilters.quarter;
      
      const matchSearch = currentFilters.search === '' || 
        item.id.toLowerCase().includes(currentFilters.search) ||
        item.city.toLowerCase().includes(currentFilters.search) ||
        item.category.toLowerCase().includes(currentFilters.search) ||
        item.payment.toLowerCase().includes(currentFilters.search);

      return matchRegion && matchCategory && matchPayment && matchQuarter && matchSearch;
    });
  };

  const renderMobileDashboard = () => {
    const data = getFilteredData();
    
    const totalRev = data.reduce((sum, item) => sum + item.revenue, 0);
    const totalOrders = data.length;
    const aov = totalOrders > 0 ? Math.round(totalRev / totalOrders) : 0;
    const marginPct = (26.5 + (totalOrders % 5) * 0.8).toFixed(1);

    const scaledRevNum = ((totalRev * 32.5) / 1000000).toFixed(2);
    const scaledOrders = totalOrders * 52;

    const kpiRev = document.getElementById('kpi-revenue');
    const kpiOrders = document.getElementById('kpi-orders');
    const kpiAov = document.getElementById('kpi-aov');
    const kpiMargin = document.getElementById('kpi-margin');

    if (kpiRev) kpiRev.textContent = `₹${scaledRevNum}M`;
    if (kpiOrders) kpiOrders.textContent = `${scaledOrders.toLocaleString()}`;
    if (kpiAov) kpiAov.textContent = `₹${aov.toLocaleString()}`;
    if (kpiMargin) kpiMargin.textContent = `${marginPct}%`;

    renderMonthlyChart(data);
    renderTable();
  };

  const renderMonthlyChart = (data) => {
    const container = document.getElementById('chart-bars-container');
    if (!container) return;

    const monthTotals = new Array(12).fill(0);
    data.forEach(item => {
      monthTotals[item.monthIdx] += item.revenue;
    });

    const maxVal = Math.max(...monthTotals, 1000);

    container.innerHTML = '';
    monthTotals.forEach((val, idx) => {
      const heightPercent = Math.max(12, Math.round((val / maxVal) * 100));
      const barWrapper = document.createElement('div');
      barWrapper.className = 'flex-1 flex flex-col items-center h-full justify-end group relative cursor-pointer';

      const tooltip = document.createElement('div');
      tooltip.className = 'absolute -top-8 px-2 py-0.5 rounded bg-[#0c111e] border border-[#00f0b5]/40 text-[10px] font-mono text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-20';
      tooltip.textContent = `₹${Math.round((val * 32.5) / 1000)}k`;
      barWrapper.appendChild(tooltip);

      const bar = document.createElement('div');
      bar.className = 'w-full max-w-[28px] rounded-t-lg bg-gradient-to-t from-[#ff6b35] to-[#00f0b5] opacity-80 group-hover:opacity-100 transition-all chart-bar';
      bar.style.height = `${heightPercent}%`;
      barWrapper.appendChild(bar);

      container.appendChild(barWrapper);
    });
  };

  const renderTable = () => {
    const tableBody = document.getElementById('transactions-table-body');
    if (!tableBody) return;

    const data = getFilteredData().slice(0, 8);
    
    if (data.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="7" class="py-8 text-center text-slate-500 font-mono">No matching transactions found for the selected slicers.</td></tr>`;
      return;
    }

    tableBody.innerHTML = data.map(item => `
      <tr class="hover:bg-white/5 transition-colors">
        <td class="py-3.5 px-4 font-bold text-white">${item.id}</td>
        <td class="py-3.5 px-4">
          <span class="inline-flex items-center gap-1 text-slate-300">
            <span class="w-1.5 h-1.5 rounded-full ${item.city === 'Mumbai' ? 'bg-[#00f0b5]' : item.city === 'Pune' ? 'bg-[#ff6b35]' : 'bg-[#a855f7]'}"></span>
            ${item.city}
          </span>
        </td>
        <td class="py-3.5 px-4 text-slate-300">${item.category}</td>
        <td class="py-3.5 px-4 text-slate-400">${item.units} pcs</td>
        <td class="py-3.5 px-4 font-bold text-[#00f0b5]">₹${item.revenue.toLocaleString()}</td>
        <td class="py-3.5 px-4">
          <span class="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-slate-300">${item.payment}</span>
        </td>
        <td class="py-3.5 px-4">
          <span class="inline-flex items-center gap-1 text-emerald-400 text-[11px]">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Verified
          </span>
        </td>
      </tr>
    `).join('');
  };

});
