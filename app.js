document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. Theme Toggle & High Contrast Mode
    // ==========================================================================
    const themeToggleBtn = document.getElementById('themeToggle');
    
    // Check local storage for theme preference
    if (localStorage.getItem('theme-contrast') === 'active') {
        document.body.classList.add('contrast-mode');
    }
    
    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('contrast-mode');
        if (document.body.classList.contains('contrast-mode')) {
            localStorage.setItem('theme-contrast', 'active');
        } else {
            localStorage.setItem('theme-contrast', 'inactive');
        }
    });

    // ==========================================================================
    // 2. Navigation Scroll & Active Link Tracking
    // ==========================================================================
    const header = document.querySelector('.header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        // Sticky Header class addition
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Active Link Highlight
        let currentSectionId = '';
        sections.forEach(sec => {
            const sectionTop = sec.offsetTop - 120;
            const sectionHeight = sec.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = sec.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // ==========================================================================
    // 3. Mobile Hamburger Menu
    // ==========================================================================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // ==========================================================================
    // 4. About Leader Tabs
    // ==========================================================================
    const aboutTabs = document.querySelectorAll('.about-tab');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    aboutTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            aboutTabs.forEach(t => t.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            tab.classList.add('active');
            const targetPaneId = tab.getAttribute('data-tab');
            document.getElementById(targetPaneId).classList.add('active');
        });
    });

    // ==========================================================================
    // 5. Statistics Count-up Animation
    // ==========================================================================
    const statCards = document.querySelectorAll('.stat-card');
    
    const countUpStats = (card) => {
        const target = parseInt(card.getAttribute('data-target'), 10);
        const numberElement = card.querySelector('.stat-number');
        const duration = 2000; // ms
        const steps = 50;
        const stepTime = duration / steps;
        let currentVal = 0;
        
        const timer = setInterval(() => {
            currentVal += Math.ceil(target / steps);
            if (currentVal >= target) {
                currentVal = target;
                clearInterval(timer);
            }
            // Add comma formatting if values exceed 1000
            numberElement.textContent = currentVal >= 1000 ? currentVal.toLocaleString() + '+' : currentVal + '+';
        }, stepTime);
    };

    // Intersection Observer for Stats
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px'
    };
    
    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                countUpStats(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    statCards.forEach(card => statsObserver.observe(card));

    // ==========================================================================
    // 6. Interactive Constituency Sector Map
    // ==========================================================================
    const mapSectors = document.querySelectorAll('.map-sector');
    const sectorTitle = document.getElementById('sectorTitle');
    const sectorDesc = document.getElementById('sectorDesc');
    const sectorHighlights = document.getElementById('sectorHighlights');
    const mapDetailsCard = document.getElementById('mapDetailsCard');
    
    const sectorData = {
        north: {
            title: "Sector North (Kosi River Corridor)",
            desc: "Primarily an agricultural zone focus. Preety Shekhar has prioritized river embankments, water filtration networks, and modern farming infrastructure here.",
            projects: ["12km Embankment Built", "4 Water Treatment Plants", "Free Solar Pumps for Farmers", "2 Primary Health Sub-centers"]
        },
        central: {
            title: "Central Zone (Gopalpur Commercial Hub)",
            desc: "The urban heart of the constituency. Major works focus on road widenings, municipal drainage systems, commercial lighting, and digital school upgrades.",
            projects: ["Model Smart School Built", "Main Market Bypass Road", "Underground Drainage System", "32 Solar High-mast Lights"]
        },
        south: {
            title: "Sector South (Industrial & ITI Zone)",
            desc: "The educational and job center. Focuses on technical skill training, micro-enterprise hubs, and vocational training clusters for youth.",
            projects: ["Gopalpur Government ITI Upgrade", "Youth incubation Center", "New Paved Highway Connection", "Weekly Mobile Health Clinic"]
        },
        west: {
            title: "West Zone (Rural Agriculture Belt)",
            desc: "Deep rural block focus. Developmental works include link road paving to connect interior villages with local markets and building community wellness centers.",
            projects: ["24km All-weather Link Roads", "Women Self-Help Center", "3 Upgraded Secondary Schools", "14 Drinking Water Tube-wells"]
        },
        east: {
            title: "East Zone (Eco-Reserve & Rural Development)",
            desc: "Eco-tourism and rural development node. Priorities are renewable solar energy grids, digital panchayats, and rural maternity healthcare clinics.",
            projects: ["100% Solar Streetlights", "Maternity Healthcare Clinic", "Panchayat Fiber Internet", "Weekly Farmer Grain Markets"]
        }
    };
    
    mapSectors.forEach(sector => {
        sector.addEventListener('click', () => {
            // Remove active state from all sectors
            mapSectors.forEach(s => s.classList.remove('active'));
            
            // Add active state to clicked sector
            sector.classList.add('active');
            
            const sectorName = sector.getAttribute('data-sector');
            const data = sectorData[sectorName];
            
            // Update Card details
            sectorTitle.textContent = data.title;
            sectorDesc.textContent = data.desc;
            
            // Render project list
            sectorHighlights.innerHTML = '';
            data.projects.forEach(project => {
                const hl = document.createElement('div');
                hl.className = 'sector-hl-item';
                hl.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${project}</span>`;
                sectorHighlights.appendChild(hl);
            });
            
            // Add animation trigger to card
            mapDetailsCard.style.animation = 'none';
            // Trigger reflow
            mapDetailsCard.offsetHeight; 
            mapDetailsCard.style.animation = 'fadeInTab 0.5s ease forwards';
        });
    });

    // ==========================================================================
    // 7. Interactive Events Calendar
    // ==========================================================================
    const calendarDaysContainer = document.getElementById('calendarDays');
    const calendarMonthYear = document.getElementById('calendarMonthYear');
    const eventDetailBox = document.getElementById('eventDetailBox');
    
    // Dynamic events data for June 2026
    const eventsData = {
        3: {
            title: "Weekly Public Grievance Sabha",
            time: "10:00 AM - 02:00 PM",
            loc: "Main Constituency Office, VIP Road",
            desc: "Weekly open meeting where citizens can directly meet MLA Preety Shekhar to submit grievances and get quick administrative resolutions."
        },
        12: {
            title: "Inauguration: Gopalpur Model High School",
            time: "11:00 AM - 12:30 PM",
            loc: "Sector North School Grounds",
            desc: "Official opening ceremony of the upgraded smart digital classroom block, English speech labs, and community athletic ground."
        },
        15: {
            title: "Rural Health & Dental Screening Camp",
            time: "09:00 AM - 04:00 PM",
            loc: "West Zone Community Hall",
            desc: "Free comprehensive health checkups, dental cleanings, ECG diagnostic, and generic medicines distribution for rural families."
        },
        20: {
            title: "Farmers Solar Pump Distribution & Meet",
            time: "03:00 PM - 05:00 PM",
            loc: "East Zone Gram Panchayat Bhavan",
            desc: "Distributing subsidized solar water pumps to local farmers and discussing crop irrigation and water conservation planning."
        },
        25: {
            title: "Women Self-Help Group (SHG) Handloom Expo",
            time: "02:00 PM - 06:00 PM",
            loc: "Central Gopalpur Town Hall",
            desc: "An exhibition showcasing handlooms, textiles, and local crafts created by women self-help clusters, supported by local startup grants."
        }
    };
    
    let currentYear = 2026;
    let currentMonth = 5; // 0-indexed, so 5 = June
    
    const renderCalendar = (year, month) => {
        const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        calendarMonthYear.textContent = `${monthNames[month]} ${year}`;
        
        calendarDaysContainer.innerHTML = '';
        
        // Days of current month
        const firstDayIndex = new Date(year, month, 1).getDay();
        const lastDayDate = new Date(year, month + 1, 0).getDate();
        
        // Inactive filler cells for previous month
        for (let i = 0; i < firstDayIndex; i++) {
            const cell = document.createElement('div');
            cell.className = 'calendar-day-cell inactive';
            cell.textContent = '';
            calendarDaysContainer.appendChild(cell);
        }
        
        // Active dates for current month
        for (let day = 1; day <= lastDayDate; day++) {
            const cell = document.createElement('div');
            cell.className = 'calendar-day-cell';
            cell.textContent = day;
            
            // Check if this date has an event (only in June 2026 in this mock)
            if (year === 2026 && month === 5 && eventsData[day]) {
                cell.classList.add('has-event');
            }
            
            cell.addEventListener('click', () => {
                // Remove selected highlight
                document.querySelectorAll('.calendar-day-cell').forEach(c => c.classList.remove('active-selected'));
                cell.classList.add('active-selected');
                
                showEventDetail(year, month, day);
            });
            
            calendarDaysContainer.appendChild(cell);
        }
    };
    
    const showEventDetail = (year, month, day) => {
        if (year === 2026 && month === 5 && eventsData[day]) {
            const ev = eventsData[day];
            eventDetailBox.innerHTML = `
                <div class="active-event-card">
                    <h4>${ev.title}</h4>
                    <ul class="event-meta-list">
                        <li><i class="fa-regular fa-clock"></i> <strong>Time:</strong> ${ev.time}</li>
                        <li><i class="fa-solid fa-location-dot"></i> <strong>Location:</strong> ${ev.loc}</li>
                    </ul>
                    <p class="event-detail-desc">${ev.desc}</p>
                    <button class="btn btn-primary btn-full" onclick="alert('Thank you for registering. An SMS invite with seat confirmation has been sent to your registered mobile number (Simulated).')">Register to Attend</button>
                </div>
            `;
            eventDetailBox.style.animation = 'none';
            eventDetailBox.offsetHeight; // Reflow
            eventDetailBox.style.animation = 'fadeInTab 0.4s ease forwards';
        } else {
            eventDetailBox.innerHTML = `
                <div class="event-detail-empty">
                    <i class="fa-solid fa-calendar-day"></i>
                    <p>No events scheduled for June ${day}, ${year}. Click marked days (e.g. 3, 12, 15, 20, 25) to see programs.</p>
                </div>
            `;
        }
    };
    
    // Calendar controls (mocked simple months change)
    document.getElementById('prevMonth').addEventListener('click', () => {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar(currentYear, currentMonth);
    });
    
    document.getElementById('nextMonth').addEventListener('click', () => {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar(currentYear, currentMonth);
    });
    
    // Initialize Calendar to June 2026
    renderCalendar(currentYear, currentMonth);

    // ==========================================================================
    // 8. Gallery Filtering & Fullscreen Lightbox
    // ==========================================================================
    const galleryTabs = document.querySelectorAll('.gallery-tab');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxVideoWrapper = document.getElementById('lightboxVideoWrapper');
    const lightboxIframe = document.getElementById('lightboxIframe');
    const lightboxCaption = document.getElementById('lightboxCaption');
    
    let activeMediaIndex = 0;
    let filteredMediaElements = [];

    // Filter Items
    galleryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            galleryTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const filterValue = tab.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInTab 0.4s ease forwards';
                } else {
                    item.style.display = 'none';
                }
            });
            updateFilteredList();
        });
    });

    const updateFilteredList = () => {
        filteredMediaElements = Array.from(galleryItems).filter(item => item.style.display !== 'none');
    };
    
    // Initial filtered setup
    updateFilteredList();

    // Lightbox triggers
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            updateFilteredList();
            activeMediaIndex = filteredMediaElements.indexOf(item);
            openLightbox(item);
        });
    });

    const openLightbox = (element) => {
        const type = element.getAttribute('data-type');
        const src = element.getAttribute('data-src');
        const cap = element.querySelector('.gallery-overlay h4').textContent;
        
        lightboxCaption.textContent = cap;
        lightboxModal.classList.add('active');
        lightboxModal.setAttribute('aria-hidden', 'false');
        
        if (type === 'image') {
            lightboxImg.src = src;
            lightboxImg.classList.remove('hidden');
            lightboxVideoWrapper.classList.add('hidden');
            lightboxIframe.src = '';
        } else if (type === 'video') {
            lightboxIframe.src = src;
            lightboxVideoWrapper.classList.remove('hidden');
            lightboxImg.classList.add('hidden');
            lightboxImg.src = '';
        }
    };
    
    const closeLightbox = () => {
        lightboxModal.classList.remove('active');
        lightboxModal.setAttribute('aria-hidden', 'true');
        lightboxIframe.src = ''; // Stop video playback
    };
    
    lightboxClose.addEventListener('click', closeLightbox);
    
    // Navigate Lightbox
    lightboxPrev.addEventListener('click', () => {
        if (filteredMediaElements.length <= 1) return;
        activeMediaIndex--;
        if (activeMediaIndex < 0) {
            activeMediaIndex = filteredMediaElements.length - 1;
        }
        openLightbox(filteredMediaElements[activeMediaIndex]);
    });

    lightboxNext.addEventListener('click', () => {
        if (filteredMediaElements.length <= 1) return;
        activeMediaIndex++;
        if (activeMediaIndex >= filteredMediaElements.length) {
            activeMediaIndex = 0;
        }
        openLightbox(filteredMediaElements[activeMediaIndex]);
    });

    // Close lightbox on clicking outside content
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) closeLightbox();
    });

    // ==========================================================================
    // 9. Public Grievance Database & Tracking (localStorage Mock)
    // ==========================================================================
    const grievanceForm = document.getElementById('grievanceForm');
    const grievanceSuccess = document.getElementById('grievanceSuccess');
    const generatedGrievanceId = document.getElementById('generatedGrievanceId');
    const fileInput = document.getElementById('gFile');
    const fileNameDisplay = document.getElementById('fileNameDisplay');
    
    const trackIdInput = document.getElementById('trackIdInput');
    const trackBtn = document.getElementById('trackBtn');
    const trackerResultPanel = document.getElementById('trackerResultPanel');

    // Prepopulate Local Storage with sample tracked grievances if empty
    const defaultGrievances = {
        "PS-GRV-1001": {
            id: "PS-GRV-1001",
            name: "Ramesh Sharma",
            category: "Roads & Transport",
            status: "Resolved",
            progress: 100,
            remarks: "Sewer and paving operations completed on Gopalpur bypass link road. Ground verification report submitted by Inspector on June 12, 2026."
        },
        "PS-GRV-1002": {
            id: "PS-GRV-1002",
            name: "Devendra Choudhary",
            category: "Water & Sanitation",
            status: "Action Initiated",
            progress: 66,
            remarks: "Public tube-well survey completed. Clean drinking water pipeline expansion approved. Contractor scheduled to initiate boring next week."
        },
        "PS-GRV-1003": {
            id: "PS-GRV-1003",
            name: "Vikas Sinha",
            category: "Electricity Supply",
            status: "Under Review",
            progress: 33,
            remarks: "Assigned to Sector East sub-station engineer. Grid load inspection scheduled to address voltage drops."
        }
    };
    
    if (!localStorage.getItem('grievances_db')) {
        localStorage.setItem('grievances_db', JSON.stringify(defaultGrievances));
    }
    
    // File upload label update
    fileInput.addEventListener('change', (e) => {
        if (fileInput.files.length > 0) {
            fileNameDisplay.textContent = fileInput.files[0].name;
        } else {
            fileNameDisplay.textContent = 'No file selected';
        }
    });

    // Submit Grievance
    grievanceForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('gName').value;
        const phone = document.getElementById('gPhone').value;
        const category = document.getElementById('gCategory').value;
        const desc = document.getElementById('gDesc').value;
        
        if (desc.trim().length < 20) {
            alert("Please describe your grievance with at least 20 characters.");
            return;
        }
        
        // Generate dynamic ID
        const randomNum = Math.floor(1000 + Math.random() * 9000);
        const refId = `PS-GRV-${randomNum}`;
        
        const newGrievance = {
            id: refId,
            name: name,
            category: category,
            status: "Submitted",
            progress: 0,
            remarks: "Grievance registered in database. Transferred to MLA Cell Desk for initial review and routing."
        };
        
        // Save to localStorage DB
        const db = JSON.parse(localStorage.getItem('grievances_db'));
        db[refId] = newGrievance;
        localStorage.setItem('grievances_db', JSON.stringify(db));
        
        // UI response
        generatedGrievanceId.textContent = refId;
        grievanceForm.reset();
        fileNameDisplay.textContent = 'No file selected';
        grievanceSuccess.classList.remove('hidden');
        
        // Hide success alert after 8 seconds
        setTimeout(() => {
            grievanceSuccess.classList.add('hidden');
        }, 12000);
    });

    // Track Grievance Status
    const trackGrievance = () => {
        const id = trackIdInput.value.trim().toUpperCase();
        if (!id) {
            alert("Please type a valid reference number.");
            return;
        }
        
        const db = JSON.parse(localStorage.getItem('grievances_db'));
        const grv = db[id];
        
        if (grv) {
            let progressPct = grv.progress;
            
            // Build visual status tracker HTML
            trackerResultPanel.innerHTML = `
                <div class="tracker-result-card">
                    <h4>Grievance Reference: <span class="navy-text">${grv.id}</span></h4>
                    <span class="g-dept">Department: ${grv.category}</span>
                    
                    <div class="timeline-tracker">
                        <div class="timeline-progress-bar" style="width: ${progressPct}%"></div>
                        
                        <div class="timeline-step completed">
                            <div class="step-node"><i class="fa-solid fa-check"></i></div>
                            <span class="step-label">Submitted</span>
                        </div>
                        <div class="timeline-step ${progressPct >= 33 ? 'completed' : ''} ${progressPct === 33 ? 'active-node' : ''}">
                            <div class="step-node"><i class="fa-solid fa-check"></i></div>
                            <span class="step-label">Review</span>
                        </div>
                        <div class="timeline-step ${progressPct >= 66 ? 'completed' : ''} ${progressPct === 66 ? 'active-node' : ''}">
                            <div class="step-node"><i class="fa-solid fa-check"></i></div>
                            <span class="step-label">Action</span>
                        </div>
                        <div class="timeline-step ${progressPct === 100 ? 'completed active-node' : ''}">
                            <div class="step-node"><i class="fa-solid fa-check"></i></div>
                            <span class="step-label">Resolved</span>
                        </div>
                    </div>
                    
                    <div class="tracker-remarks">
                        <h5>Official Action Remarks:</h5>
                        <p>${grv.remarks}</p>
                    </div>
                </div>
            `;
        } else {
            trackerResultPanel.innerHTML = `
                <div class="tracker-empty-state">
                    <i class="fa-solid fa-triangle-exclamation" style="color: var(--color-saffron)"></i>
                    <h4>Reference ID Not Found</h4>
                    <p>No grievance matching "<strong>${id}</strong>" exists in our directory. Make sure you typed the exact reference (e.g. PS-GRV-1001).</p>
                </div>
            `;
        }
        
        trackerResultPanel.style.animation = 'none';
        trackerResultPanel.offsetHeight; // Reflow
        trackerResultPanel.style.animation = 'fadeInTab 0.5s ease forwards';
    };
    
    trackBtn.addEventListener('click', trackGrievance);
    trackIdInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') trackGrievance();
    });

    // ==========================================================================
    // 10. जन संवाद: Interactive Survey Poll & Suggestions Wall
    // ==========================================================================
    
    // A. Survey Poll Logic
    const pollOptionsContainer = document.getElementById('pollOptions');
    const pollTotalVotesText = document.getElementById('pollTotalVotes');
    const pollOptButtons = document.querySelectorAll('.poll-opt-btn');
    
    // Load or initialize poll database in localStorage
    const defaultPollData = {
        votes: {
            education: 516,
            health: 645,
            roads: 405,
            water: 276
        },
        hasVoted: false
    };
    
    let pollDb = JSON.parse(localStorage.getItem('constituency_poll_db'));
    if (!pollDb) {
        pollDb = defaultPollData;
        localStorage.setItem('constituency_poll_db', JSON.stringify(pollDb));
    }
    
    const updatePollVisuals = (animate = false) => {
        const votes = pollDb.votes;
        const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);
        pollTotalVotesText.textContent = `Total Votes: ${totalVotes.toLocaleString()} • Updates in real-time`;
        
        pollOptButtons.forEach(btn => {
            const opt = btn.getAttribute('data-option');
            const optVotes = votes[opt];
            const pct = totalVotes > 0 ? Math.round((optVotes / totalVotes) * 100) : 0;
            
            btn.querySelector('.opt-pct').textContent = `${pct}%`;
            
            const bar = btn.querySelector('.opt-bar');
            if (animate) {
                bar.style.width = '0%';
                setTimeout(() => {
                    bar.style.width = `${pct}%`;
                }, 50);
            } else {
                bar.style.width = `${pct}%`;
            }
            
            if (pollDb.hasVoted) {
                btn.classList.add('voted');
                btn.style.pointerEvents = 'none';
            }
        });
    };
    
    pollOptButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (pollDb.hasVoted) {
                alert("You have already voted in this quarterly survey.");
                return;
            }
            
            const opt = btn.getAttribute('data-option');
            pollDb.votes[opt]++;
            pollDb.hasVoted = true;
            localStorage.setItem('constituency_poll_db', JSON.stringify(pollDb));
            
            updatePollVisuals(true);
            alert("Thank you! Your vote has been logged and percentages updated.");
        });
    });
    
    // Initialize poll displays
    updatePollVisuals();

    // B. Suggestions Wall Logic
    const suggestionForm = document.getElementById('suggestionForm');
    const suggestionWall = document.getElementById('suggestionWall');
    const sUser = document.getElementById('sUser');
    const sText = document.getElementById('sText');
    
    // Load or initialize suggestion board
    const defaultSuggestions = [
        { name: "Ramesh K.", text: "We need solar streetlights installed along the bypass road leading to the Girls Degree College. It gets very dark after 6 PM.", time: "2 hours ago" },
        { name: "Sunita Devi", text: "A weekly skill center or computer course for rural women in Sector West would help local cottage business owners.", time: "1 day ago" },
        { name: "Anand Verma", text: "Please look into repairing the water filtration plant near Gopalpur Bus Stand. Currently it is discharging muddy water.", time: "2 days ago" }
    ];
    
    let wallDb = JSON.parse(localStorage.getItem('suggestion_wall_db'));
    if (!wallDb) {
        wallDb = defaultSuggestions;
        localStorage.setItem('suggestion_wall_db', JSON.stringify(wallDb));
    }
    
    const renderSuggestions = () => {
        suggestionWall.innerHTML = '';
        wallDb.forEach(item => {
            const card = document.createElement('div');
            card.className = 'suggestion-card';
            card.innerHTML = `
                <p class="s-text">"${item.text}"</p>
                <span class="s-meta">By ${item.name} • ${item.time}</span>
            `;
            suggestionWall.appendChild(card);
        });
        
        // Scroll suggestion wall to bottom
        suggestionWall.scrollTop = suggestionWall.scrollHeight;
    };
    
    suggestionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = sUser.value.trim();
        const text = sText.value.trim();
        
        if (!name || !text) return;
        
        const newSuggestion = {
            name: name,
            text: text,
            time: "Just now"
        };
        
        wallDb.push(newSuggestion);
        localStorage.setItem('suggestion_wall_db', JSON.stringify(wallDb));
        
        renderSuggestions();
        
        sUser.value = '';
        sText.value = '';
        
        // Scroll suggestion wall to bottom
        setTimeout(() => {
            suggestionWall.scrollTop = suggestionWall.scrollHeight;
        }, 100);
    });
    
    // Initialize suggestions wall
    renderSuggestions();

    // ==========================================================================
    // 11. Contact Form Submit Handler
    // ==========================================================================
    const contactForm = document.getElementById('contactForm');
    const contactSuccess = document.getElementById('contactSuccess');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('cName').value;
        const email = document.getElementById('cEmail').value;
        const phone = document.getElementById('cPhone').value;
        const subject = document.getElementById('cSubject').value;
        const message = document.getElementById('cMessage').value;
        
        console.log("Contact submission received:", { name, email, phone, subject, message });
        
        // UI response
        contactForm.reset();
        contactSuccess.classList.remove('hidden');
        
        setTimeout(() => {
            contactSuccess.classList.add('hidden');
        }, 8000);
    });

});
