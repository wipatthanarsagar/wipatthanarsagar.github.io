'use strict';

// 🌟 papertext.js, papertext1.js နှင့် papertext2.js ထဲက စာသား Array များကို Import လုပ်ပါတယ်
import { ptextChapters } from './papertext.js';
import { ptextChapters1 } from './papertext1.js';
import { ptextChapters2 } from './papertext2.js';
import { ptextChapters3 } from './papertext3.js';


/* == GLOBAL STATE == */
let currentLineHeight = 2.0;
let currentLetterSpacing = 0;
let restoreTimer = null;
let fontResizeObserver = null; 

/* == SEMANTIC SYSTEM & DYNAMIC UI GENERATION == */
function buildSemanticParagraphs() {
    let globalIndex = 1;
    
    // စာသားတွေ dynamic ဝင်မယ့် အဓိက Container နှင့် မာတိကာ Container ကို ဖမ်းယူခြင်း
    const container = document.getElementById('js-audio-chapters-container') || document.querySelector('.audio-chapters-list');
    const tocList = document.getElementById('toc-list');
    
    if (!container) return;
    container.innerHTML = ''; // Container အဟောင်းကို ရှင်းထုတ်ခြင်း

    if (tocList) tocList.innerHTML = ''; // မာတိကာအဟောင်းကို ရှင်းထုတ်ခြင်း

    // 🌟 papertext.js, papertext1.js နှင့် papertext2.js က Array များကို စုစည်းပေါင်းစပ်ခြင်း (မရှိခဲ့လျှင်လည်း Error မတက်အောင် ကာကွယ်ထားပါသည်)
    const chaptersPart1 = typeof ptextChapters !== 'undefined' ? ptextChapters : [];
    const chaptersPart2 = typeof ptextChapters1 !== 'undefined' ? ptextChapters1 : [];
    const chaptersPart3 = typeof ptextChapters2 !== 'undefined' ? ptextChapters2 : [];
 const chaptersPart4 = typeof ptextChapters3 !== 'undefined' ? ptextChapters3 : [];
 
    const allChapters = [...chaptersPart1, ...chaptersPart2, ...chaptersPart3, ...chaptersPart4];
    
    allChapters.forEach((chapter) => {
        // --- ၁။ HTML အတွင်း Section နှင့် ခေါင်းစဉ် (H1/H2/H3) ၊ အသံဖွင့်ခလုတ်ကို Dynamic ဆောက်ခြင်း ---
        const section = document.createElement('section');
        section.id = chapter.id;
        section.style.marginBottom = "25px";

        // 🌟 ptext.js က ပေးလိုက်တဲ့ headerTag (h1, h2, h3) အတိုင်း ယူပါမည်။ မပါရင် h3 လို့ ပုံမှန်အတိုင်း သတ်မှတ်ပါမည်။
        const headerTagName = chapter.headerTag || 'h3'; 
        const headerElement = document.createElement(headerTagName); 
        
        // အသံဖိုင်ရှိလျှင် ဖွင့်ရန် ခလုတ်ထည့်မည်
        if (chapter.audio) {
            const btn = document.createElement('button');
            btn.className = 'speaker-btn';
            btn.textContent = '🔊';
            
            // pati-audio.js ဘက်က Next/Prev စနစ်တွေအတွက် data attribute ထည့်ပေးထားခြင်း
            btn.setAttribute('data-src', chapter.audio);
            btn.setAttribute('data-title', chapter.title);
            
            btn.onclick = function() {
                if (typeof window.togglePaperAudio === 'function') {
                    window.togglePaperAudio(btn, chapter.audio, chapter.title);
                }
            };
            headerElement.appendChild(btn);
            headerElement.appendChild(document.createTextNode(' ' + chapter.title));
        } else {
            headerElement.textContent = chapter.title;
        }
        
        section.appendChild(headerElement);
        container.appendChild(section);

        // --- ၂။ မာတိကာ (TOC List) ကိုပါ Dynamic အလိုအလျောက် ထည့်သွင်းခြင်း ---
        if (tocList) {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = `#${chapter.id}`;
            a.className = chapter.tocClass || 'title'; 
            a.textContent = chapter.title;
            a.onclick = function() {
                if (typeof window.toggleTOC === 'function') window.toggleTOC();
            };
            li.appendChild(a);
            tocList.appendChild(li);
        }

        // --- ၃။ ကျမ်းစာ စာပိုဒ်များကို ခွဲထုတ်တည်ဆောက်ခြင်း ---
        if (chapter.content) {
            const rawText = chapter.content.trim();
            const paragraphs = rawText
                .split(/\n\s*\n/)
                .filter(p => p.trim() !== '');

            paragraphs.forEach((text) => {
                const cleanText = text.trim();

                // ===== GAP SYSTEM =====
                if (cleanText === '@@gap') {
                    const gap = document.createElement('div');
                    gap.className = 'big-gap';
                    section.appendChild(gap);
                    return;
                }

                // ===== PARAGRAPH =====
                const p = document.createElement('p');
                p.setAttribute('data-p', globalIndex);
                p.textContent = cleanText;

                section.appendChild(p);
                globalIndex++;
            });
        }
    });
}

function saveReadingPosition() {
    const paragraphs = document.querySelectorAll('article p');
    let currentParagraph = null;
    let offsetRatio = 0;
    const viewportCenter = window.innerHeight / 2;

    paragraphs.forEach(p => {
        const rect = p.getBoundingClientRect();
        if (rect.top <= viewportCenter && rect.bottom >= viewportCenter) {
            currentParagraph = p.dataset.p;
            offsetRatio = (viewportCenter - rect.top) / rect.height;
        }
    });

    if (currentParagraph) {
        localStorage.setItem(
            'readingPosition',
            JSON.stringify({
                paragraph: currentParagraph,
                offsetRatio: offsetRatio
            })
        );
    }
}

function restoreReadingPosition() {
    const saved = localStorage.getItem('readingPosition');
    if (!saved) return;
    let data;
    try {
        data = JSON.parse(saved);
    } catch {
        return;
    }

    const target = document.querySelector(`[data-p="${data.paragraph}"]`);
    if (!target) return;
    
    const paragraphHeight = target.offsetHeight;
    const offsetInsideParagraph = paragraphHeight * (data.offsetRatio || 0);
    const absoluteTop = target.getBoundingClientRect().top + window.scrollY;
    
    const viewportCenter = window.innerHeight / 2;
    const finalY = absoluteTop + offsetInsideParagraph - viewportCenter;
    
    window.scrollTo({
        top: finalY,
        behavior: 'auto'
    });
}

function triggerLayoutObserver() {
    if (fontResizeObserver) {
        fontResizeObserver.disconnect();
    }

    const articleElement = document.querySelector('article');
    if (!articleElement) return;

    fontResizeObserver = new ResizeObserver((entries) => {
        for (let entry of entries) {
            restoreReadingPosition();
            fontResizeObserver.disconnect();
            fontResizeObserver = null;
        }
    });

    fontResizeObserver.observe(articleElement);
}

/* == TOGGLE SYSTEM == */
function toggleTOC() {
    const tocOverlay = document.getElementById('toc-overlay');
    if (!tocOverlay) return;
    const isOpening = tocOverlay.style.display !== 'block';
    if (isOpening) {
        tocOverlay.style.display = 'block';
        setTimeout(() => {
            const activeItem = document.querySelector('.active-chapter');
            const tocList = document.querySelector('.toc-list');
            if (activeItem && tocList) {
                activeItem.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
            }
        }, 100);
    } else {
        tocOverlay.style.display = 'none';
        clearTOCSearch();
    }
}

function toggleSetting() {
    const settingOverlay = document.getElementById('setting-overlay');
    if (!settingOverlay) return;
    const isVisible = settingOverlay.style.display === 'block';
    settingOverlay.style.display = isVisible ? 'none' : 'block';
}

function downloadPDF() {
    toggleSetting();
    setTimeout(() => {
        window.print();
    }, 500);
}

function toggleReadingMode() {
    document.body.classList.toggle('focus-mode');
}

/* == LAST READ SYSTEM == */
function saveCurrentPage() {
    const activeChapterLink = document.querySelector('.active-chapter');
    if (activeChapterLink) {
        localStorage.setItem('lastReadTitle', activeChapterLink.textContent);
    } else {
        localStorage.setItem('lastReadTitle', document.title);
    }
    localStorage.setItem('lastReadUrl', window.location.href);
}

// သီးခြားခွဲထားသော Show Last Read Link Function
function showLastReadLink() {
    const lastTitle = localStorage.getItem('lastReadTitle');
    const lastUrl = localStorage.getItem('lastReadUrl');
    const lastReadContainer = document.getElementById('last-read-container');
    if (
        lastTitle &&
        lastUrl &&
        window.location.href !== lastUrl &&
        lastReadContainer
    ) {
        lastReadContainer.innerHTML = `
            <div style="background: #eadebc; border: 1px solid #443300; padding: 15px; margin: 10px; border-radius: 8px; text-align:center;">
                <p style="color: #443300; font-size: 14px; margin-bottom: 5px;">
                    သင်နောက်ဆုံး ဖတ်လက်စအပိုင်း -
                </p>
                <a href="${lastUrl}" style="color: #443300; font-weight: bold; text-decoration: none;">
                    📖 ${lastTitle} သို့ ပြန်သွားရန်
                </a>
            </div>
        `;
    }
}

/* == LINE HEIGHT SYSTEM == */
function applyLineHeight() {
    const content = document.getElementById('reading-content');
    if (content) {
        content.style.lineHeight = currentLineHeight;
    }
    const lhDisplay = document.getElementById('lh-display');
    if (lhDisplay) {
        lhDisplay.innerText = currentLineHeight.toFixed(1);
    }
    const lineButtons = document.querySelectorAll('.line-btn');
    lineButtons.forEach(btn => {
        btn.classList.remove('active-preset');
        if (parseFloat(btn.dataset.value) === currentLineHeight) {
            btn.classList.add('active-preset');
        }
    });
    localStorage.setItem('userLineHeight', currentLineHeight);
}

function adjustLineHeight(amount) {
    saveReadingPosition();
    let next = Math.round((currentLineHeight + amount) * 10) / 10;
    if (next >= 1.0 && next <= 100.0) {
        currentLineHeight = next;
        triggerLayoutObserver();
        applyLineHeight();
    }
}

/* == LETTER SPACING SYSTEM == */
function applyLetterSpacing() {
    const content = document.getElementById('reading-content');
    if (content) {
        content.style.letterSpacing = currentLetterSpacing + 'px';
    }
    const lsDisplay = document.getElementById('ls-display');
    if (lsDisplay) {
        lsDisplay.innerText = currentLetterSpacing;
    }
    const letterButtons = document.querySelectorAll('.letter-btn');
    letterButtons.forEach(btn => {
        btn.classList.remove('active-preset');
        if (parseFloat(btn.dataset.value) === currentLetterSpacing) {
            btn.classList.add('active-preset');
        }
    });
    localStorage.setItem('userLetterSpacing', currentLetterSpacing);
}

function adjustLetterSpacing(amount) {
    saveReadingPosition();
    let next = Math.round((currentLetterSpacing + amount) * 10) / 10;
    if (next >= 0 && next <= 10) {
        currentLetterSpacing = next;
        triggerLayoutObserver();
        applyLetterSpacing();
    }
}

/* == TOC SEARCH == */
function clearTOCSearch() {
    const tocSearch = document.getElementById('toc-search');
    const tocItems = document.querySelectorAll('.toc-list li');
    if (tocSearch) {
        tocSearch.value = '';
    }
    tocItems.forEach(item => {
        item.style.display = 'block';
    });
}

/* == FONT SIZE SYSTEM == */
let fontSize = parseInt(localStorage.getItem('userFontSize')) || 25;

function renderFontSize() {
    const articleElement = document.querySelector('article');
    if (articleElement) {
        articleElement.style.fontSize = fontSize + 'px';
    }
    const fontDisplay = document.getElementById('font-size-display');
    if (fontDisplay) {
        fontDisplay.textContent = fontSize;
    }
    const sizeTens = document.getElementById('size-tens');
    const sizeOnes = document.getElementById('size-ones');
    if (sizeTens) {
        sizeTens.textContent = Math.floor(fontSize / 10);
    }
    if (sizeOnes) {
        sizeOnes.textContent = fontSize % 10;
    }
    localStorage.setItem('userFontSize', fontSize);
}

function changeFontSize(amount) {
    saveReadingPosition();
    const next = fontSize + amount;
    if (next >= 10 && next <= 70) {
        fontSize = next;
        triggerLayoutObserver();
        renderFontSize();
    }
}

/* == FONT WEIGHT SYSTEM == */
let currentWeight = parseInt(localStorage.getItem('userFontWeight')) || 500;

function renderWeight() {
    const articleElement = document.querySelector('article');
    if (articleElement) {
        articleElement.style.fontWeight = currentWeight;
    }
    const hundreds = document.getElementById('digit-hundreds');
    const tens = document.getElementById('digit-tens');
    const ones = document.getElementById('digit-ones');
    if (hundreds) {
        hundreds.textContent = Math.floor(currentWeight / 100);
    }
    if (tens) {
        tens.textContent = Math.floor((currentWeight % 100) / 10);
    }
    if (ones) {
        ones.textContent = currentWeight % 10;
    }
    
    const weightButtons = document.querySelectorAll('#weight-buttons .preset-btn');
    weightButtons.forEach(btn => {
        btn.classList.toggle('active-preset', parseInt(btn.dataset.weight) === currentWeight);
    });
    localStorage.setItem('userFontWeight', currentWeight);
}

function changeWeight(amount) {
    saveReadingPosition();
    const next = currentWeight + amount;
    if (next >= 100 && next <= 900) {
        currentWeight = next;
        triggerLayoutObserver();
        renderWeight();
    }
}

/* == MAIN INIT == */
function init() {
    const article = document.querySelector('article');
    const tocSearch = document.getElementById('toc-search');
    
    // 🌟 Dynamic ပုံစံဖြင့် စာသား၊ ခေါင်းစဉ်နှင့် မာတိကာများကို ဆောက်လုပ်ခြင်း
    buildSemanticParagraphs();
    
    const tocItems = document.querySelectorAll('.toc-list li');

    /* ===== LOAD & APPLY ALL SAVED SETTINGS ===== */
    const savedLH = localStorage.getItem('userLineHeight');
    if (savedLH !== null) {
        currentLineHeight = parseFloat(savedLH);
    }
    applyLineHeight();
    
    const savedLS = localStorage.getItem('userLetterSpacing');
    if (savedLS !== null) {
        currentLetterSpacing = parseFloat(savedLS);
    }
    applyLetterSpacing();

    const savedFS = localStorage.getItem('userFontSize');
    if (savedFS !== null) {
        fontSize = parseInt(savedFS);
    }
    renderFontSize();

    const savedFW = localStorage.getItem('userFontWeight');
    if (savedFW !== null) {
        currentWeight = parseInt(savedFW);
    }
    renderWeight();
    
    /* ===== TEXT ALIGN SYSTEM INIT ===== */
    const alignLeftBtn = document.getElementById('align-left-btn');
    const alignJustifyBtn = document.getElementById('align-justify-btn');
    const savedTextAlign = localStorage.getItem('userTextAlign') || 'left';

    const applyTextAlign = (alignMode) => {
        if (alignMode === 'justify') {
            document.body.classList.add('text-align-justify');
            if (alignLeftBtn) alignLeftBtn.classList.remove('active-preset');
            if (alignJustifyBtn) alignJustifyBtn.classList.add('active-preset');
        } else {
            document.body.classList.remove('text-align-justify');
            if (alignLeftBtn) alignLeftBtn.classList.add('active-preset');
            if (alignJustifyBtn) alignJustifyBtn.classList.remove('active-preset');
        }
        localStorage.setItem('userTextAlign', alignMode);
    };

    applyTextAlign(savedTextAlign);

    if (alignLeftBtn) {
        alignLeftBtn.onclick = () => {
            saveReadingPosition();
            applyTextAlign('left');
            triggerLayoutObserver();
        };
    }
    if (alignJustifyBtn) {
        alignJustifyBtn.onclick = () => {
            saveReadingPosition();
            applyTextAlign('justify');
            triggerLayoutObserver();
        };
    }
    
    /* ===== LAST READ ===== */
    saveCurrentPage();
    showLastReadLink();

    /* ===== INITIAL RESTORE WITH OBSERVER ===== */
    triggerLayoutObserver(); 
    
    let readingTimer;
    window.addEventListener('scroll', () => {
        clearTimeout(readingTimer);
        readingTimer = setTimeout(() => {
            saveReadingPosition();
            saveCurrentPage(); 
        }, 200);
    });
    
    /* ===== TOC ACTIVE ===== */
    const sections = document.querySelectorAll('article section');
    const tocLinks = document.querySelectorAll('.toc-list li a');
    const observerOptions = {
        root: null,
        rootMargin: '-10% 0px -70% 0px',
        threshold: 0
    };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                tocLinks.forEach(link => {
                    link.classList.remove('active-chapter');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active-chapter');
                        localStorage.setItem('lastReadChapter', id);
                    }
                });
            }
        });
    }, observerOptions);
    sections.forEach(section => {
        observer.observe(section);
    });
    
    /* ===== LINE HEIGHT BUTTONS ===== */
    const lineButtons = document.querySelectorAll('.line-btn');
    lineButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            saveReadingPosition();
            currentLineHeight = parseFloat(btn.dataset.value);
            triggerLayoutObserver();
            applyLineHeight();
        });
    });
    
    /* ===== LETTER SPACING BUTTONS ===== */
    const letterButtons = document.querySelectorAll('.letter-btn');
    letterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            saveReadingPosition();
            currentLetterSpacing = parseFloat(btn.dataset.value);
            triggerLayoutObserver();
            applyLetterSpacing();
        });
    });
    
    /* ===== FONT SIZE BUTTON EVENTS ===== */
    const fontIncrease = document.getElementById('font-increase');
    if (fontIncrease) fontIncrease.onclick = () => { changeFontSize(1); };
    
    const fontDecrease = document.getElementById('font-decrease');
    if (fontDecrease) fontDecrease.onclick = () => { changeFontSize(-1); };
    
    const sizePlus10 = document.getElementById('size-plus-10');
    if (sizePlus10) sizePlus10.onclick = () => { changeFontSize(10); };
    
    const sizeMinus10 = document.getElementById('size-minus-10');
    if (sizeMinus10) sizeMinus10.onclick = () => { changeFontSize(-10); };
    
    const sizePlus1 = document.getElementById('size-plus-1');
    if (sizePlus1) sizePlus1.onclick = () => { changeFontSize(1); };
    
    const sizeMinus1 = document.getElementById('size-minus-1');
    if (sizeMinus1) sizeMinus1.onclick = () => { changeFontSize(-1); };
    
    /* ===== FONT WEIGHT BUTTON EVENTS ===== */
    const weightButtons = document.querySelectorAll('#weight-buttons .preset-btn');
    weightButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            saveReadingPosition();
            currentWeight = parseInt(btn.dataset.weight);
            triggerLayoutObserver();
            renderWeight();
        });
    });
    
    const weightPlus100 = document.getElementById('weight-plus-100');
    if (weightPlus100) weightPlus100.onclick = () => { changeWeight(100); };
    
    const weightMinus100 = document.getElementById('weight-minus-100');
    if (weightMinus100) weightMinus100.onclick = () => { changeWeight(-100); };
    
    const weightPlus10 = document.getElementById('weight-plus-10');
    if (weightPlus10) weightPlus10.onclick = () => { changeWeight(10); };
    
    const weightMinus10 = document.getElementById('weight-minus-10');
    if (weightMinus10) weightMinus10.onclick = () => { changeWeight(-10); };
    
    const weightPlus1 = document.getElementById('weight-plus-1');
    if (weightPlus1) weightPlus1.onclick = () => { changeWeight(1); };
    
    const weightMinus1 = document.getElementById('weight-minus-1');
    if (weightMinus1) weightMinus1.onclick = () => { changeWeight(-1); };
    
    /* ===== TOC TOP/BOTTOM ===== */
    const tocTopBtn = document.getElementById('toc-top-btn');
    const tocBottomBtn = document.getElementById('toc-bottom-btn');
    const tocContent = document.querySelector('.toc-list');
    if (tocTopBtn && tocContent) {
        tocTopBtn.addEventListener('click', () => {
            tocContent.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    if (tocBottomBtn && tocContent) {
        tocBottomBtn.addEventListener('click', () => {
            tocContent.scrollTo({ top: tocContent.scrollHeight, behavior: 'smooth' });
        });
    }
    
    /* ===== TOC SEARCH ===== */
    if (tocSearch) {
        tocSearch.addEventListener('input', () => {
            const searchText = tocSearch.value.toLowerCase();
            tocItems.forEach(item => {
                const text = item.textContent.toLowerCase();
                item.style.display = text.includes(searchText) ? 'block' : 'none';
            });
        });
    }
    
    /* ===== LONG PRESS SELECT ===== */
    let timer;
    let isLongPressed = false;
    let startX, startY;
    if (article) {
        article.addEventListener('touchstart', e => {
            isLongPressed = false;
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            timer = setTimeout(() => {
                isLongPressed = true;
                article.style.webkitUserSelect = 'text';
                article.style.userSelect = 'text';
            }, 500);
        });
        article.addEventListener('touchmove', e => {
            let moveX = e.touches[0].clientX;
            let moveY = e.touches[0].clientY;
            if (
                Math.abs(moveX - startX) > 10 ||
                Math.abs(moveY - startY) > 10
            ) {
                clearTimeout(timer);
            }
        });
        article.addEventListener('touchend', () => {
            clearTimeout(timer);
            if (!isLongPressed) {
                if (window.getSelection().toString() === '') {
                    article.style.webkitUserSelect = 'none';
                    article.style.userSelect = 'none';
                }
            }
        });
    }

    // 🌟 Custom Hex Color Feature Initialization & Logic
    initCustomColorFeature();
    
    // 🌟 အားလုံးပြီးဆုံးကြောင်း အချက်ပေးခြင်း (Auto Play အတွက်)
    setTimeout(() => {
        document.dispatchEvent(new Event('paperReady'));
    }, 100);
}

// 🌟 Custom Color Picker Feature Implementation Logic (Hex & RGB Support Added with Refined UI/UX)
function initCustomColorFeature() {
    const textColorInput = document.getElementById('custom-text-color');
    const bgColorInput = document.getElementById('custom-bg-color');
    const confirmBtn = document.getElementById('color-confirm-btn');
    const resetBtn = document.getElementById('color-reset-btn');
    const chipsList = document.getElementById('color-chips-list');

    if (!textColorInput || !bgColorInput || !confirmBtn || !resetBtn || !chipsList) return;

    let history = JSON.parse(localStorage.getItem('customColorHistory')) || [];

    const applyColors = (textHex, bgHex) => {
        // Darkmode override guard: mark custom color active so darkmode/readingmode classes won't overwrite inline styles
        document.body.setAttribute('data-custom-color', 'true');
        
        document.body.style.backgroundColor = bgHex;
        const article = document.querySelector('article');
        if (article) {
            article.style.color = textHex;
            const headers = article.querySelectorAll('h1, h2, h3, p');
            headers.forEach(el => el.style.color = textHex);
        }
        localStorage.setItem('userCustomTextHex', textHex);
        localStorage.setItem('userCustomBgHex', bgHex);
    };

    // Load saved custom colors if exist
    const savedTextHex = localStorage.getItem('userCustomTextHex');
    const savedBgHex = localStorage.getItem('userCustomBgHex');
    if (savedTextHex && savedBgHex) {
        textColorInput.value = savedTextHex;
        bgColorInput.value = savedBgHex;
        applyColors(savedTextHex, savedBgHex);
    }

    const renderChips = () => {
        chipsList.innerHTML = '';
        history.forEach((item, index) => {
            const chip = document.createElement('div');
            chip.className = 'color-chip';

            chip.innerHTML = `
                <div class="color-chip-preview-row">
                    <div class="color-preview-box" style="color: ${item.text}; background: ${item.bg};" title="စာသားအရောင်">စာ</div>
                    <div class="color-preview-box" style="color: #443300; background: ${item.bg};" title="နောက်ခံအရောင်">နောက်</div>
                    <div class="color-chip-details">
                        <span>စာသား: ${item.text}</span>
                        <span>နောက်ခံ: ${item.bg}</span>
                    </div>
                </div>
                <div class="color-chip-actions">
                    <div class="color-chip-left-actions">
                        <button class="color-chip-btn use-btn">သုံးရန်</button>
                        <button class="color-chip-btn fav-btn" title="အကြိုက်ဆုံးအဖြစ်မှတ်ရန်">${item.favorite ? '★' : '☆'}</button>
                    </div>
                    <div class="delete-container">
                        <button class="color-chip-btn del-btn" title="ဖျက်ရန်">🗑 ဖျက်ရန်</button>
                    </div>
                </div>
                <div class="delete-confirm-slot"></div>
            `;

            // "သုံးရန်" ခလုတ်ကို နှိပ်၍ အရောင်အသုံးပြုခြင်း
            chip.querySelector('.use-btn').onclick = () => {
                textColorInput.value = item.text;
                bgColorInput.value = item.bg;
                applyColors(item.text, item.bg);
            };

            // Favorite toggle with limit checking (maximum 4 favorites allowed)
            chip.querySelector('.fav-btn').onclick = (e) => {
                e.stopPropagation();
                const currentFavCount = history.filter(h => h.favorite).length;
                if (!item.favorite && currentFavCount >= 4) {
                    return; // အများဆုံး ၄ ခုသာ အကြိုက်ဆုံးလုပ်ခွင့်ပြုသည်
                }
                item.favorite = !item.favorite;
                saveAndRender();
            };

            // Delete with inline UI confirmation below the buttons (No side-scrolling issue)
            const delBtn = chip.querySelector('.del-btn');
            const confirmSlot = chip.querySelector('.delete-confirm-slot');
            delBtn.onclick = (e) => {
                e.stopPropagation();
                confirmSlot.innerHTML = `
                    <div class="delete-confirm-box">
                        <span>ဒီအရောင်မှတ်တမ်းကို ဖျက်မှာ သေချာပြီလား?</span>
                        <div class="delete-confirm-buttons">
                            <button class="yes-del">ဖျက်မည်</button>
                            <button class="no-del">မဖျက်</button>
                        </div>
                    </div>
                `;
                confirmSlot.querySelector('.yes-del').onclick = (ev) => {
                    ev.stopPropagation();
                    history.splice(index, 1);
                    saveAndRender();
                };
                confirmSlot.querySelector('.no-del').onclick = (ev) => {
                    ev.stopPropagation();
                    confirmSlot.innerHTML = '';
                };
            };

            chipsList.appendChild(chip);
        });
    };

    const saveAndRender = () => {
        localStorage.setItem('customColorHistory', JSON.stringify(history));
        renderChips();
    };

    // Helper function to validate and format color input (Hex or RGB)
    const parseColorInput = (inputVal) => {
        inputVal = inputVal.trim();
        const hexRegex = /^#([0-9A-F]{3}){1,2}$/i;
        const rgbRegex = /^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/i;
        const rawRgbNumbers = /^(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})$/;

        if (hexRegex.test(inputVal)) {
            return inputVal;
        } else if (rgbRegex.test(inputVal)) {
            return inputVal;
        } else if (rawRgbNumbers.test(inputVal)) {
            return `rgb(${inputVal})`;
        }
        return null;
    };

    confirmBtn.onclick = () => {
        const textVal = parseColorInput(textColorInput.value);
        const bgVal = parseColorInput(bgColorInput.value);

        if (!textVal || !bgVal) {
            return;
        }

        applyColors(textVal, bgVal);

        // Check if exact color combination already exists in history
        const existingIndex = history.findIndex(h => h.text.toLowerCase() === textVal.toLowerCase() && h.bg.toLowerCase() === bgVal.toLowerCase());
        
        if (existingIndex !== -1) {
            // If already exists, move it to the top (most recent)
            const item = history.splice(existingIndex, 1)[0];
            history.unshift(item);
        } else {
            // Add new color to the top
            history.unshift({ text: textVal, bg: bgVal, favorite: false });
            
            // Limit total history to maximum 5 items
            if (history.length > 5) {
                // Find the oldest non-favorite item to remove first
                let removed = false;
                for (let i = history.length - 1; i >= 0; i--) {
                    if (!history[i].favorite) {
                        history.splice(i, 1);
                        removed = true;
                        break;
                    }
                }
                // If all 5 items are favorites, remove the absolute last item as fallback
                if (!removed) {
                    history.pop();
                }
            }
        }

        saveAndRender();
    };

    resetBtn.onclick = () => {
        document.body.removeAttribute('data-custom-color');
        localStorage.removeItem('userCustomTextHex');
        localStorage.removeItem('userCustomBgHex');
        textColorInput.value = '';
        bgColorInput.value = '';
        document.body.style.backgroundColor = '';
        const article = document.querySelector('article');
        if (article) {
            article.style.color = '';
            article.querySelectorAll('h1, h2, h3, p').forEach(el => el.style.color = '');
        }
        location.reload();
    };

    renderChips();
}

/* ===== EXPORT FUNCTIONS TO GLOBAL WINDOW ===== */
window.toggleTOC = toggleTOC;
window.toggleSetting = toggleSetting;
window.downloadPDF = downloadPDF;
window.toggleReadingMode = toggleReadingMode;
window.adjustLineHeight = adjustLineHeight;
window.adjustLetterSpacing = adjustLetterSpacing;
window.changeFontSize = changeFontSize;
window.changeWeight = changeWeight;

/* == SINGLE DOMCONTENTLOADED == */
document.addEventListener('DOMContentLoaded', init);
