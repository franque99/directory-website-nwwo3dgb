
document.addEventListener('DOMContentLoaded', async () => {
    // --- 1. Variáveis Globais (referências a elementos DOM) ---
    // REMOVED: loginButton, passwordInput, loginScreen, errorMessage
    const appScreen = document.getElementById('app-screen');
    const appTitle = document.getElementById('app-title');
    const menuToggleButton = document.getElementById('menu-toggle-btn');
    const sidebar = document.querySelector('.sidebar');

    const newSiteNameInput = document.getElementById('new-site-name');
    const addSiteButton = document.getElementById('add-site-button');
    const addSiteForm = document.getElementById('add-site-form');
    const activeSiteList = document.getElementById('active-site-list'); 

    const initialBankrollSiteSelect = document.getElementById('initial-bankroll-site-select');
    const initialBankrollAmountInput = document.getElementById('initial-bankroll-amount');
    const setInitialBankrollButton = document.getElementById('set-initial-bankroll-button');
    const bankrollTotalBalanceDisplay = document.getElementById('bankroll-total-balance-display');
    const siteCurrentBankrollList = document.getElementById('site-current-bankroll-list');

    const calcCurrentBankrollInput = document.getElementById('calc-current-bankroll');
    const calcRiskPercentageInput = document.getElementById('calc-risk-percentage');
    const calculateBuyinButton = document.getElementById('calculate-buyin-button');
    const calculatorForm = document.getElementById('calculator-form');
    const suggestedBuyinSpan = document.getElementById('suggested-buyin');
    const buyinWarningsSpan = document.getElementById('buyin-warnings');

    const loadingOverlay = document.getElementById('loading-overlay');

    const customModalOverlay = document.getElementById('custom-modal-overlay');
    const customModalTitle = document.getElementById('custom-modal-title');
    const customModalMessage = document.getElementById('custom-modal-message');
    const customModalButtons = document.getElementById('custom-modal-buttons');

    // REMOVED: const correctPassword = "mtts"; // Senha para entrada no aplicativo

    // Elementos do formulário de torneios
    const addTournamentForm = document.getElementById('add-tournament-form');
    const dateInput = document.getElementById('tournament-date');
    const siteSelect = document.getElementById('tournament-site');
    const nameInput = document.getElementById('tournament-name');
    const buyinInput = document.getElementById('tournament-buyin');
    const reentriesInput = document.getElementById('tournament-reentries');
    const payoutInput = document.getElementById('tournament-payout');
    const tournamentNotesInput = document.getElementById('tournament-notes'); 
    const submitTournamentBtn = document.getElementById('submit-tournament-btn');
    const tournamentResetBtn = document.getElementById('tournament-reset-btn');
    const tournamentTotalBuyinFiltered = document.getElementById('tournament-total-buyin-filtered'); 
    const tournamentTotalPayoutFiltered = document.getElementById('tournament-total-payout-filtered'); 
    const tournamentTotalProfitFiltered = document.getElementById('tournament-total-profit-filtered'); 


    // Elementos do formulário de transações
    const transactionFormEl = document.getElementById('transaction-form');
    const transactionDateInput = document.getElementById('transaction-date');
    const transactionSiteSelect = document.getElementById('transaction-site');
    const transactionAmountInput = document.getElementById('transaction-amount');
    const transactionNotesInput = document.getElementById('transaction-notes'); 
    const addDepositBtn = document.getElementById('add-deposit-btn');
    const addWithdrawBtn = document.getElementById('add-withdraw-btn');
    const transactionResetBtn = document.getElementById('transaction-reset-btn');
    const transactionTotalAmountFiltered = document.getElementById('transaction-total-amount-filtered'); 

    // Elementos de filtro de torneios
    const tournamentFilterDateRange = document.getElementById('tournament-filter-date-range'); 
    const tournamentCustomDateFilters = document.getElementById('tournament-custom-date-filters'); 
    const tournamentFilterStartDate = document.getElementById('tournament-filter-start-date');
    const tournamentFilterEndDate = document.getElementById('tournament-filter-end-date');
    const tournamentFilterSite = document.getElementById('tournament-filter-site');
    const applyTournamentFilterBtn = document.getElementById('apply-tournament-filter-btn');
    const clearTournamentFiltersBtn = document.getElementById('clear-tournament-filters-btn');

    // Elementos de filtro de transações
    const transactionFilterDateRange = document.getElementById('transaction-filter-date-range'); 
    const transactionCustomDateFilters = document.getElementById('transaction-custom-date-filters'); 
    const transactionFilterStartDate = document.getElementById('transaction-filter-start-date');
    const transactionFilterEndDate = document.getElementById('transaction-filter-end-date');
    const transactionFilterSite = document.getElementById('transaction-filter-site');
    const transactionFilterType = document.getElementById('transaction-filter-type');
    const applyTransactionFilterBtn = document.getElementById('apply-transaction-filter-btn');
    const clearTransactionFiltersBtn = document.getElementById('clear-transaction-filters-btn');

    // Instâncias de gráficos
    let bankrollEvolutionChartInstance = null;
    let profitLossBySiteChartInstance = null;

    // Estado da ordenação da tabela de torneios
    let currentTournamentSortColumn = null;
    let currentTournamentSortDirection = 'desc';

    // Elementos de metas
    const addGoalForm = document.getElementById('add-goal-form');
    const goalDescriptionInput = document.getElementById('goal-description');
    const goalTargetAmountInput = document.getElementById('goal-target-amount');
    const goalDueDateInput = document.getElementById('goal-due-date');
    const addGoalButton = document.getElementById('add-goal-button');
    const goalResetBtn = document.getElementById('goal-reset-btn');
    const goalsListTable = document.getElementById('goals-list');
    
    // Import Data elements
    const importDataJsonInput = document.getElementById('import-data-json');
    const importDataBtn = document.getElementById('import-data-btn');

    // Journal elements
    const addJournalEntryForm = document.getElementById('add-journal-entry-form');
    const journalDateInput = document.getElementById('journal-date');
    const journalNotesInput = document.getElementById('journal-notes');
    const submitJournalBtn = document.getElementById('submit-journal-btn');
    const journalResetBtn = document.getElementById('journal-reset-btn');
    const journalEntriesListDiv = document.getElementById('journal-entries-list');

    // Study Library elements
    const addStudyResourceForm = document.getElementById('add-study-resource-form');
    const studyTitleInput = document.getElementById('study-title');
    const studyTypeSelect = document.getElementById('study-type');
    const studyAuthorInput = document.getElementById('study-author');
    const studyLinkInput = document.getElementById('study-link');
    const studyCompletionDateInput = document.getElementById('study-completion-date');
    const studyNotesInput = document.getElementById('study-notes');
    const submitStudyResourceBtn = document.getElementById('submit-study-resource-btn');
    const studyResourceResetBtn = document.getElementById('study-resource-reset-btn');
    const studyResourcesListTable = document.getElementById('study-resources-list');

    // Software Management elements
    const addSoftwareForm = document.getElementById('add-software-form');
    const softwareNameInput = document.getElementById('software-name');
    const softwareCostInput = document.getElementById('software-cost');
    const softwarePurchaseDateInput = document.getElementById('software-purchase-date');
    const softwareExpirationDateInput = document.getElementById('software-expiration-date');
    const softwareNotesInput = document.getElementById('software-notes');
    const submitSoftwareBtn = document.getElementById('submit-software-btn');
    const softwareResetBtn = document.getElementById('software-reset-btn');
    const softwareListTable = document.getElementById('software-list');


    // --- 2. Funções de Utilitário da UI (Modularização da UI) ---
    const ui = {
        showLoading: (message = 'Carregando...') => {
            if (loadingOverlay) {
                loadingOverlay.querySelector('p').textContent = message;
                loadingOverlay.classList.remove('hidden');
            }
        },

        hideLoading: () => {
            if (loadingOverlay) {
                loadingOverlay.classList.add('hidden');
            }
        },

        showCustomAlert: (message, title = 'Aviso') => {
            return new Promise(resolve => {
                if (!customModalOverlay) {
                    alert(`${title}: ${message}`); // Fallback
                    resolve();
                    return;
                }
                customModalTitle.textContent = title;
                customModalMessage.textContent = message;
                customModalButtons.innerHTML = '';
                const okButton = document.createElement('button');
                okButton.textContent = 'OK';
                okButton.className = 'btn-alert';
                okButton.onclick = () => {
                    customModalOverlay.classList.add('hidden');
                    resolve();
                };
                customModalButtons.appendChild(okButton);
                customModalOverlay.classList.remove('hidden');
            });
        },

        showCustomConfirm: (message, onConfirm, onCancel, title = 'Confirmação') => {
            if (!customModalOverlay) {
                if (confirm(`${title}: ${message}`)) {
                    onConfirm();
                } else if (onCancel) {
                    onCancel();
                }
                return;
            }

            customModalTitle.textContent = title;
            customModalMessage.textContent = message;
            customModalButtons.innerHTML = '';

            const confirmButton = document.createElement('button');
            confirmButton.textContent = 'Sim';
            confirmButton.className = 'btn-confirm';
            confirmButton.onclick = () => {
                customModalOverlay.classList.add('hidden');
                onConfirm();
            };

            const cancelButton = document.createElement('button');
            cancelButton.textContent = 'Não';
            cancelButton.className = 'btn-cancel';
            cancelButton.onclick = () => {
                customModalOverlay.classList.add('hidden');
                if (onCancel) onCancel();
            };

            customModalButtons.appendChild(confirmButton);
            customModalButtons.appendChild(cancelButton);
            customModalOverlay.classList.remove('hidden');
        },

        setValidationMessage: (inputElement, message, isValid) => {
            const formGroup = inputElement.closest('.form-group');
            if (!formGroup) return;

            const validationMessageSpan = formGroup.querySelector('.validation-message');
            if (validationMessageSpan) {
                validationMessageSpan.textContent = message;
                if (isValid) {
                    validationMessageSpan.classList.remove('active');
                    inputElement.classList.remove('invalid');
                } else {
                    validationMessageSpan.classList.add('active');
                    inputElement.classList.add('invalid');
                }
            }
        },

        clearAllValidationMessages: () => {
            document.querySelectorAll('.validation-message').forEach(span => {
                span.textContent = '';
                span.classList.remove('active');
            });
            document.querySelectorAll('input.invalid, select.invalid, textarea.invalid').forEach(input => {
                input.classList.remove('invalid');
            });
        },
        
        validateField: (inputElement, condition, errorMessage) => {
            if (!condition) {
                ui.setValidationMessage(inputElement, errorMessage, false);
                return false;
            } else {
                ui.setValidationMessage(inputElement, '', true);
                return true;
            }
        }
    };

    // --- 3. Modelo de Dados e Persistência (Com localStorage) ---
    let appData = {
        tournaments: [],
        transactions: [],
        goals: [], 
        journalEntries: [], 
        studyResources: [], 
        software: [], 
        sites: [ // Default sites
            "CoinPoker", "ChampionPoker", "888poker", "PokerStars.es", "VangPoker",
            "PokerStars", "GGPoker", "partypoker", "YaPoker", "WPT Global"
        ],
        initialBankrolls: {},
    };

    // Salva os dados no localStorage do navegador
    const saveData = () => {
        localStorage.setItem('pokerAppData', JSON.stringify(appData));
        console.log("Dados salvos:", appData);
    };

    // Carrega os dados do localStorage do navegador
    const loadData = () => {
        const storedData = localStorage.getItem('pokerAppData');
        if (storedData) {
            const loadedData = JSON.parse(storedData);
            appData.tournaments = loadedData.tournaments || [];
            appData.transactions = loadedData.transactions || [];
            appData.goals = loadedData.goals || []; 
            appData.journalEntries = loadedData.journalEntries || []; 
            appData.studyResources = loadedData.studyResources || []; 
            appData.software = loadedData.software || []; 
            
            const defaultSites = [
                "CoinPoker", "ChampionPoker", "888poker", "PokerStars.es", "VangPoker",
                "PokerStars", "GGPoker", "partypoker", "YaPoker", "WPT Global"
            ];
            // Garante que os sites padrão estejam sempre presentes, e adiciona os personalizados
            appData.sites = Array.from(new Set([...defaultSites, ...(loadedData.sites || [])])); 

            appData.initialBankrolls = loadedData.initialBankrolls || {};
        }
        console.log("Dados carregados:", appData);
    };

    // dataManager - Adaptações para usar a estrutura appData e saveData/loadData
    const dataManager = {
        appData: appData, // Referência direta para a variável appData global

        // Salvar/Atualizar Torneio
        saveTournament: async (tournament) => {
            const existingIndex = dataManager.appData.tournaments.findIndex(t => t.id === tournament.id);
            if (existingIndex > -1) {
                dataManager.appData.tournaments[existingIndex] = tournament;
            } else {
                dataManager.appData.tournaments.push(tournament);
            }
            saveData();
        },

        // Excluir Torneio
        deleteTournament: async (id) => {
            dataManager.appData.tournaments = dataManager.appData.tournaments.filter(t => t.id !== id);
            saveData();
        },

        // Salvar/Atualizar Transação
        saveTransaction: async (transaction) => {
            const existingIndex = dataManager.appData.transactions.findIndex(t => t.id === transaction.id);
            if (existingIndex > -1) {
                dataManager.appData.transactions[existingIndex] = transaction;
            } else {
                dataManager.appData.transactions.push(transaction);
            }
            saveData();
        },

        // Excluir Transação
        deleteTransaction: async (id) => {
            dataManager.appData.transactions = dataManager.appData.transactions.filter(t => t.id !== id);
            saveData();
        },

        // Salvar/Atualizar Meta
        saveGoal: async (goal) => {
            const existingIndex = dataManager.appData.goals.findIndex(g => g.id === goal.id);
            if (existingIndex > -1) {
                dataManager.appData.goals[existingIndex] = goal;
            } else {
                dataManager.appData.goals.push(goal);
            }
            saveData();
        },

        // Excluir Meta
        deleteGoal: async (id) => {
            dataManager.appData.goals = dataManager.appData.goals.filter(g => g.id !== id);
            saveData();
        },

        // Salvar/Atualizar Entrada do Diário
        saveJournalEntry: async (entry) => {
            const existingIndex = dataManager.appData.journalEntries.findIndex(e => e.id === entry.id);
            if (existingIndex > -1) {
                dataManager.appData.journalEntries[existingIndex] = entry;
            } else {
                dataManager.appData.journalEntries.push(entry);
            }
            saveData();
        },

        // Excluir Entrada do Diário
        deleteJournalEntry: async (id) => {
            dataManager.appData.journalEntries = dataManager.appData.journalEntries.filter(e => e.id !== id);
            saveData();
        },

        // Salvar/Atualizar Recurso de Estudo
        saveStudyResource: async (resource) => {
            const existingIndex = dataManager.appData.studyResources.findIndex(r => r.id === resource.id);
            if (existingIndex > -1) {
                dataManager.appData.studyResources[existingIndex] = resource;
            } else {
                dataManager.appData.studyResources.push(resource);
            }
            saveData();
        },

        // Excluir Recurso de Estudo
        deleteStudyResource: async (id) => {
            dataManager.appData.studyResources = dataManager.appData.studyResources.filter(r => r.id !== id);
            saveData();
        },

        // Salvar/Atualizar Software
        saveSoftware: async (software) => {
            const existingIndex = dataManager.appData.software.findIndex(s => s.id === software.id);
            if (existingIndex > -1) {
                dataManager.appData.software[existingIndex] = software;
            } else {
                dataManager.appData.software.push(software);
            }
            saveData();
        },

        // Excluir Software
        deleteSoftware: async (id) => {
            dataManager.appData.software = dataManager.appData.software.filter(s => s.id !== id);
            saveData();
        },

        // Adicionar Site
        addSite: async (siteName) => {
            if (!dataManager.appData.sites.includes(siteName)) {
                dataManager.appData.sites.push(siteName);
                // Inicializa o bankroll inicial para a nova sala como 0
                dataManager.appData.initialBankrolls[siteName] = 0;
                saveData();
            }
        },

        // Remover Site
        removeSite: async (siteName) => {
            dataManager.appData.sites = dataManager.appData.sites.filter(site => site !== siteName);
            delete dataManager.appData.initialBankrolls[siteName]; // Remove o bankroll inicial associado
            saveData();
        },

        // Definir Bankroll Inicial
        setInitialBankroll: async (siteName, amount) => {
            dataManager.appData.initialBankrolls[siteName] = amount;
            saveData();
        },

        // Importar dados
        importData: (jsonData) => {
            try {
                const parsedData = JSON.parse(jsonData);

                // Basic schema validation for main arrays
                const expectedArrays = ['tournaments', 'transactions', 'goals', 'journalEntries', 'studyResources', 'software', 'sites']; 
                for (const key of expectedArrays) {
                    if (parsedData[key] && !Array.isArray(parsedData[key])) {
                        throw new Error(`Dados inválidos para ${key}: esperado um array.`);
                    }
                }
                if (parsedData.initialBankrolls && typeof parsedData.initialBankrolls !== 'object') {
                    throw new Error(`Dados inválidos para initialBankrolls: esperado um objeto.`);
                }

                // Assign data, ensuring to only load expected fields
                appData.tournaments = parsedData.tournaments || [];
                appData.transactions = parsedData.transactions || [];
                appData.goals = parsedData.goals || []; 
                appData.journalEntries = parsedData.journalEntries || []; 
                appData.studyResources = parsedData.studyResources || []; 
                appData.software = parsedData.software || []; 

                const defaultSites = [
                    "CoinPoker", "ChampionPoker", "888poker", "PokerStars.es", "VangPoker",
                    "PokerStars", "GGPoker", "partypoker", "YaPoker", "WPT Global"
                ];
                appData.sites = Array.from(new Set([...defaultSites, ...(parsedData.sites || [])])); 

                appData.initialBankrolls = parsedData.initialBankrolls || {};
                
                saveData();
                return true;
            } catch (error) {
                console.error("Erro ao importar dados:", error);
                return false;
            }
        },

        // Métodos de Cálculo
        calculateBankroll: () => {
            let initialTotalBankroll = Object.values(dataManager.appData.initialBankrolls).reduce((sum, amount) => sum + amount, 0);

            let totalDeposits = dataManager.appData.transactions
                .filter(t => t.type === 'Depósito')
                .reduce((sum, t) => sum + t.amount, 0);

            let totalWithdrawals = dataManager.appData.transactions
                .filter(t => t.type === 'Saque')
                .reduce((sum, t) => sum + t.amount, 0);

            let totalBuyins = dataManager.appData.tournaments
                .reduce((sum, t) => sum + (t.buyin * (t.reentries + 1)), 0);

            let totalPayouts = dataManager.appData.tournaments
                .reduce((sum, t) => sum + t.payout, 0);

            let totalProfitFromTournaments = totalPayouts - totalBuyins;
            let totalNetTransactions = totalDeposits - totalWithdrawals;

            // Software costs are still considered part of overall bankroll impact
            let totalSoftwareCost = dataManager.appData.software.reduce((sum, s) => sum + s.cost, 0);


            return initialTotalBankroll + totalProfitFromTournaments + totalNetTransactions - totalSoftwareCost;
        },

        calculateDashboardStats: () => {
            let totalBuyins = dataManager.appData.tournaments
                .reduce((sum, t) => sum + (t.buyin * (t.reentries + 1)), 0);
            let totalPayouts = dataManager.appData.tournaments
                .reduce((sum, t) => sum + t.payout, 0);
            let totalProfitTournaments = totalPayouts - totalBuyins;

            let totalDeposits = dataManager.appData.transactions
                .filter(t => t.type === 'Depósito')
                .reduce((sum, t) => sum + t.amount, 0);
            let totalWithdrawals = dataManager.appData.transactions
                .filter(t => t.type === 'Saque')
                .reduce((sum, t) => sum + t.amount, 0);
            let totalNetTransactions = totalDeposits - totalWithdrawals;

            let totalSoftwareCost = dataManager.appData.software.reduce((sum, s) => sum + s.cost, 0);

            let initialTotalBankroll = Object.values(dataManager.appData.initialBankrolls).reduce((sum, amount) => sum + amount, 0);
            
            let currentTotalBankroll = initialTotalBankroll + totalProfitTournaments + totalNetTransactions - totalSoftwareCost;
            let totalProfitOverall = totalProfitTournaments - totalSoftwareCost; 

            let roi = totalBuyins > 0 ? ((totalProfitTournaments / totalBuyins) * 100).toFixed(2) : 0;
            
            return {
                currentTotalBankroll,
                totalProfit: totalProfitOverall, 
                tournamentsCount: dataManager.appData.tournaments.length,
                roi
            };
        }
    };
    
    // --- 4. Funções para Gerenciar Períodos de Data ---
    const dateRangeManager = {
        getDatesForRange: (range) => {
            const today = new Date();
            let startDate = null;
            let endDate = null;

            switch (range) {
                case 'last7days':
                    startDate = new Date(today);
                    startDate.setDate(today.getDate() - 7);
                    endDate = today;
                    break;
                case 'currentMonth':
                    startDate = new Date(today.getFullYear(), today.getMonth(), 1);
                    endDate = today;
                    break;
                case 'lastMonth':
                    startDate = new Date(today.getFullYear(), today.getMonth() - 1, 1);
                    endDate = new Date(today.getFullYear(), today.getMonth(), 0);
                    break;
                case 'currentYear':
                    startDate = new Date(today.getFullYear(), 0, 1);
                    endDate = today;
                    break;
                case 'lastYear':
                    startDate = new Date(today.getFullYear() - 1, 0, 1);
                    endDate = new Date(today.getFullYear() - 1, 11, 31);
                    break;
                case '': // All time
                case 'custom':
                    return { startDate: null, endDate: null }; // Will be handled by custom inputs
            }
            // Format dates to YYYY-MM-DD
            return {
                startDate: startDate ? startDate.toISOString().split('T')[0] : null,
                endDate: endDate ? endDate.toISOString().split('T')[0] : null
            };
        },
        setupDateRangeFilters: () => {
            // Tournament Filters
            if (tournamentFilterDateRange) {
                tournamentFilterDateRange.addEventListener('change', () => {
                    if (tournamentFilterDateRange.value === 'custom') {
                        tournamentCustomDateFilters.style.display = 'flex';
                    } else {
                        tournamentCustomDateFilters.style.display = 'none';
                        const dates = dateRangeManager.getDatesForRange(tournamentFilterDateRange.value);
                        tournamentFilterStartDate.value = dates.startDate || '';
                        tournamentFilterEndDate.value = dates.endDate || '';
                    }
                    render.renderAllViews();
                });
            }

            // Transaction Filters
            if (transactionFilterDateRange) {
                transactionFilterDateRange.addEventListener('change', () => {
                    if (transactionFilterDateRange.value === 'custom') {
                        transactionCustomDateFilters.style.display = 'flex';
                    } else {
                        transactionCustomDateFilters.style.display = 'none';
                        const dates = dateRangeManager.getDatesForRange(transactionFilterDateRange.value);
                        transactionFilterStartDate.value = dates.startDate || '';
                        transactionFilterEndDate.value = dates.endDate || '';
                    }
                    render.renderAllViews();
                });
            }
        }
    };


    // --- 5. Lógica de Navegação e Renderização de Views ---
    const viewManager = {
        showView: async (viewId) => {
            ui.clearAllValidationMessages();

            document.querySelectorAll('.main-content .view').forEach(view => {
                view.classList.add('hidden');
                view.classList.remove('active');
            });

            document.querySelectorAll('.sidebar nav ul li a').forEach(link => {
                link.classList.remove('active');
            });

            const viewToShow = document.getElementById(`${viewId}-view`);
            if (viewToShow) {
                viewToShow.classList.remove('hidden');
                viewToShow.classList.add('active');
            }

            const navLinkToActivate = document.getElementById(`nav-${viewId}`);
            if (navLinkToActivate) {
                navLinkToActivate.classList.add('active');
                appTitle.textContent = navLinkToActivate.textContent;
            }

            render.renderAllViews();
        },

        setupNavigation: () => {
            const navLinks = document.querySelectorAll('.sidebar nav ul li a');
            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault(); // Previne o comportamento padrão do link
                    const viewId = e.target.id.replace('nav-', ''); // Obtém o ID da view a partir do ID do link
                    viewManager.showView(viewId); // Chama a função centralizada para exibir a view
                });
            });
        }
    };

    // --- 6. Funções de Renderização Específicas ---
    const render = {
        renderDashboard: () => {
            const stats = dataManager.calculateDashboardStats();
            if (document.getElementById('dashboard-total-bankroll')) {
                document.getElementById('dashboard-total-bankroll').textContent = `R$ ${stats.currentTotalBankroll.toFixed(2)}`;
                document.getElementById('dashboard-total-bankroll').parentElement.classList.toggle('positive', stats.currentTotalBankroll >= 0);
                document.getElementById('dashboard-total-bankroll').parentElement.classList.toggle('negative', stats.currentTotalBankroll < 0);
            }
            if (document.getElementById('dashboard-total-profit')) {
                document.getElementById('dashboard-total-profit').textContent = `R$ ${stats.totalProfit.toFixed(2)}`;
                document.getElementById('dashboard-total-profit').parentElement.classList.toggle('positive', stats.totalProfit >= 0);
                document.getElementById('dashboard-total-profit').parentElement.classList.toggle('negative', stats.totalProfit < 0);
            }
            if (document.getElementById('dashboard-tournaments-count')) {
                document.getElementById('dashboard-tournaments-count').textContent = stats.tournamentsCount;
            }
            if (document.getElementById('dashboard-roi')) {
                document.getElementById('dashboard-roi').textContent = `${stats.roi}%`;
            }
            const userIdDisplay = document.getElementById('user-id-display');
            if (userIdDisplay) {
                userIdDisplay.textContent = `Offline (localStorage)`;
            }
        },

        renderTournamentsTable: () => {
            const tournamentList = document.getElementById('tournament-list');
            if (!tournamentList) return;
            tournamentList.innerHTML = ''; 
            
            let filteredTournaments = [...dataManager.appData.tournaments];

            // Aplica filtros
            const { startDate: filterStartDate, endDate: filterEndDate } = filterManager.getDatesForFilter('tournament'); 
            if (filterStartDate) {
                filteredTournaments = filteredTournaments.filter(t => new Date(t.date) >= new Date(filterStartDate));
            }
            if (filterEndDate) {
                filteredTournaments = filteredTournaments.filter(t => new Date(t.date) <= new Date(filterEndDate));
            }
            if (tournamentFilterSite && tournamentFilterSite.value) {
                filteredTournaments = filteredTournaments.filter(t => t.site === tournamentFilterSite.value);
            }

            // Mensagem de "Nenhum dado"
            if (filteredTournaments.length === 0) {
                tournamentList.innerHTML = '<tr><td colspan="7" class="text-center">Nenhum torneio encontrado com os filtros aplicados.</td></tr>'; // Adjust colspan
                if (tournamentTotalBuyinFiltered) tournamentTotalBuyinFiltered.textContent = 'R$ 0,00';
                if (tournamentTotalPayoutFiltered) tournamentTotalPayoutFiltered.textContent = 'R$ 0,00';
                if (tournamentTotalProfitFiltered) tournamentTotalProfitFiltered.textContent = 'R$ 0,00';
                return;
            }

            // Aplica ordenação
            if (currentTournamentSortColumn) {
                filteredTournaments.sort((a, b) => {
                    let valA = a[currentTournamentSortColumn];
                    let valB = b[currentTournamentSortColumn];

                    if (currentTournamentSortColumn === 'date') {
                        valA = new Date(valA);
                        valB = new Date(valB);
                    } else if (['buyin', 'reentries', 'payout'].includes(currentTournamentSortColumn)) {
                        valA = parseFloat(valA);
                        valB = parseFloat(valB);
                    } else if (currentTournamentSortColumn === 'buyinTotal') { // Tratamento especial para coluna calculada
                        valA = a.buyin * (a.reentries + 1);
                        valB = b.buyin * (b.reentries + 1);
                    } else if (currentTournamentSortColumn === 'profit') { // Tratamento especial para coluna calculada
                        valA = a.payout - (a.buyin * (a.reentries + 1));
                        valB = b.payout - (b.buyin * (b.reentries + 1));
                    }
                    

                    if (valA < valB) {
                        return currentTournamentSortDirection === 'asc' ? -1 : 1;
                    }
                    if (valA > valB) {
                        return currentTournamentSortDirection === 'asc' ? 1 : -1;
                    }
                    return 0;
                });
            } else {
                // Ordenação padrão por data se nenhuma coluna for selecionada
                filteredTournaments.sort((a, b) => new Date(b.date) - new Date(a.date));
            }

            let totalBuyinFiltered = 0; 
            let totalPayoutFiltered = 0; 
            let totalProfitFiltered = 0; 

            filteredTournaments.forEach((t) => {
                const buyinTotal = t.buyin * (t.reentries + 1);
                const profit = t.payout - buyinTotal;

                totalBuyinFiltered += buyinTotal; 
                totalPayoutFiltered += t.payout; 
                totalProfitFiltered += profit; 

                const row = document.createElement('tr');
                const profitClass = profit >= 0 ? 'positive' : 'negative'; 
                row.innerHTML = `
                    <td>${t.date}</td>
                    <td>${t.site}</td>
                    <td>${t.tournamentName}</td>
                    <td>R$ ${buyinTotal.toFixed(2)}</td>
                    <td>R$ ${t.payout.toFixed(2)}</td>
                    <td class="${profitClass}">R$ ${profit.toFixed(2)}</td>
                    <td>
                        <button class="edit-btn" data-type="tournament" data-id="${t.id}">✏️</button>
                        <button class="delete-btn" data-type="tournament" data-id="${t.id}">&times;</button>
                    </td>
                `;
                tournamentList.appendChild(row);
            });

            // Update totals footer
            if (tournamentTotalBuyinFiltered) tournamentTotalBuyinFiltered.textContent = `R$ ${totalBuyinFiltered.toFixed(2)}`;
            if (tournamentTotalPayoutFiltered) tournamentTotalPayoutFiltered.textContent = `R$ ${totalPayoutFiltered.toFixed(2)}`;
            if (tournamentTotalProfitFiltered) tournamentTotalProfitFiltered.textContent = `R$ ${totalProfitFiltered.toFixed(2)}`;

            
            // Adiciona listener genérico de eventos para botões de exclusão e edição
            tournamentList.removeEventListener('click', handleTournamentTableClick); 
            tournamentList.addEventListener('click', handleTournamentTableClick);

            function handleTournamentTableClick(e) {
                const target = e.target;
                const id = target.getAttribute('data-id');
                const type = target.getAttribute('data-type');

                if (type === 'tournament') {
                    if (target.classList.contains('delete-btn')) {
                        const targetTournament = dataManager.appData.tournaments.find(t => t.id === id);
                        if (!targetTournament) return;

                        ui.showCustomConfirm(
                            `Tem certeza que deseja remover o torneio "${targetTournament.tournamentName}"?`,
                            async () => {
                                await dataManager.deleteTournament(id);
                                ui.showCustomAlert('Torneio removido com sucesso!', 'Removido');
                                render.renderAllViews();
                            },
                            () => {},
                            'Confirmar Exclusão'
                        );
                    } else if (target.classList.contains('edit-btn')) {
                        tournamentForm.loadTournamentForEdit(id);
                    }
                }
            }

            // Adiciona listeners de eventos de ordenação aos cabeçalhos da tabela
            document.querySelectorAll('#tournaments-view .data-table th').forEach(header => {
                header.removeEventListener('click', handleTournamentSortClick); 
                header.addEventListener('click', handleTournamentSortClick);
            });

            function handleTournamentSortClick(e) {
                const header = e.currentTarget; 
                const column = header.dataset.column;
                if (column) {
                    document.querySelectorAll('#tournaments-view .data-table th').forEach(th => {
                        if (th !== header) {
                            th.setAttribute('aria-sort', 'none');
                        }
                    });

                    if (currentTournamentSortColumn === column) {
                        currentTournamentSortDirection = currentTournamentSortDirection === 'asc' ? 'desc' : 'asc';
                    } else {
                        currentTournamentSortColumn = column;
                        currentTournamentSortDirection = 'asc'; 
                    }
                    header.setAttribute('aria-sort', currentTournamentSortDirection); 
                    render.renderAllViews();
                }
            }
        },

        renderTransactionsTable: () => {
            const transactionList = document.getElementById('transaction-list');
            if (!transactionList) return;
            transactionList.innerHTML = ''; 
            
            let filteredTransactions = [...dataManager.appData.transactions];

            // Aplica filtros
            const { startDate: filterStartDate, endDate: filterEndDate } = filterManager.getDatesForFilter('transaction'); 
            if (filterStartDate) {
                filteredTransactions = filteredTransactions.filter(t => new Date(t.date) >= new Date(filterStartDate));
            }
            if (filterEndDate) {
                filteredTransactions = filteredTransactions.filter(t => new Date(t.date) <= new Date(filterEndDate));
            }
            if (transactionFilterSite && transactionFilterSite.value) {
                filteredTransactions = filteredTransactions.filter(t => t.site === transactionFilterSite.value);
            }
            if (transactionFilterType && transactionFilterType.value) {
                filteredTransactions = filteredTransactions.filter(t => t.type === transactionFilterType.value);
            }

            // Mensagem de "Nenhum dado"
            if (filteredTransactions.length === 0) {
                transactionList.innerHTML = '<tr><td colspan="5" class="text-center">Nenhuma transação encontrada com os filtros aplicados.</td></tr>';
                if (transactionTotalAmountFiltered) transactionTotalAmountFiltered.textContent = 'R$ 0,00';
                return;
            }

            filteredTransactions.sort((a, b) => new Date(b.date) - new Date(a.date));

            let totalAmountFiltered = 0; 

            filteredTransactions.forEach((t) => {
                totalAmountFiltered += (t.type === 'Depósito' ? t.amount : -t.amount); 
                const row = document.createElement('tr');
                const valueClass = t.type === 'Depósito' ? 'positive' : 'negative'; 
                row.innerHTML = `
                    <td>${t.date}</td>
                    <td>${t.site}</td>
                    <td class="${valueClass}">${t.type}</td>
                    <td>R$ ${t.amount.toFixed(2)}</td>
                    <td>
                        <button class="edit-btn" data-type="transaction" data-id="${t.id}">✏️</button>
                        <button class="delete-btn" data-type="transaction" data-id="${t.id}">&times;</button>
                    </td>
                `;
                transactionList.appendChild(row);
            });

            // Update totals footer
            if (transactionTotalAmountFiltered) transactionTotalAmountFiltered.textContent = `R$ ${totalAmountFiltered.toFixed(2)}`;

            // Adiciona listener genérico de eventos para botões de exclusão e edição
            transactionList.removeEventListener('click', handleTransactionTableClick); 
            transactionList.addEventListener('click', handleTransactionTableClick);

            function handleTransactionTableClick(e) {
                const target = e.target;
                const id = target.getAttribute('data-id');
                const type = target.getAttribute('data-type');

                if (type === 'transaction') {
                    if (target.classList.contains('delete-btn')) {
                        const targetTransaction = dataManager.appData.transactions.find(t => t.id === id);
                        if (!targetTransaction) return;

                        ui.showCustomConfirm(
                            `Tem certeza que deseja remover esta transação de ${targetTransaction.type} de R$ ${targetTransaction.amount.toFixed(2)}?`,
                            async () => {
                                await dataManager.deleteTransaction(id);
                                ui.showCustomAlert('Transação removida com sucesso!', 'Removido');
                                render.renderAllViews();
                            },
                            () => {},
                            'Confirmar Exclusão'
                        );
                    } else if (target.classList.contains('edit-btn')) {
                        transactionForm.loadTransactionForEdit(id);
                    }
                }
            }
        },

        renderGoalsTable: () => { 
            const goalsList = document.getElementById('goals-list');
            if (!goalsList) return;
            goalsList.innerHTML = '';

            const sortedGoals = [...dataManager.appData.goals].sort((a, b) => {
                const dateA = a.dueDate ? new Date(a.dueDate) : new Date(8640000000000000); 
                const dateB = b.dueDate ? new Date(b.dueDate) : new Date(8640000000000000);
                return dateA - dateB;
            });

            if (sortedGoals.length === 0) {
                goalsList.innerHTML = '<tr><td colspan="5" class="text-center">Nenhuma meta definida ainda.</td></tr>';
                return;
            }

            const currentBankroll = dataManager.calculateBankroll(); 

            sortedGoals.forEach(g => {
                const row = document.createElement('tr');
                let statusText = 'Em Andamento';
                let statusClass = '';
                let progressPercentage = 0;
                let progressText = '';

                if (g.targetAmount !== null && g.targetAmount !== undefined) {
                    if (currentBankroll >= g.targetAmount) {
                        statusText = 'Concluída';
                        statusClass = 'positive';
                        progressPercentage = 100;
                        progressText = `R$ ${g.targetAmount.toFixed(2)} atingido!`;
                    } else {
                        progressPercentage = (currentBankroll / g.targetAmount) * 100;
                        if (progressPercentage < 0) progressPercentage = 0; 
                        if (progressPercentage > 100) progressPercentage = 100; 
                        progressText = `R$ ${currentBankroll.toFixed(2)} / R$ ${g.targetAmount.toFixed(2)}`;
                    }
                } else {
                    if (g.dueDate && new Date(g.dueDate) < new Date()) {
                         statusText = 'Vencida';
                         statusClass = 'negative';
                         progressText = 'Data limite atingida.';
                    } else {
                        statusText = 'Em Andamento';
                        statusClass = '';
                        progressText = 'Não aplicável (meta não monetária).';
                    }
                }

                if (g.dueDate && new Date(g.dueDate) < new Date() && statusText !== 'Concluída') {
                    statusText = 'Atrasada';
                    statusClass = 'negative';
                }


                row.innerHTML = `
                    <td>
                        ${g.description}
                        ${g.targetAmount !== null && g.targetAmount !== undefined ? `
                            <div class="progress-container">
                                <div class="progress-bar" style="width: ${progressPercentage.toFixed(0)}%;"></div>
                            </div>
                            <div class="progress-text">${progressText} (${progressPercentage.toFixed(0)}%)</div>
                        ` : ''}
                    </td>
                    <td>${g.targetAmount ? `R$ ${g.targetAmount.toFixed(2)}` : 'N/A'}</td>
                    <td>${g.dueDate || 'N/A'}</td>
                    <td class="${statusClass}">${statusText}</td>
                    <td>
                        <button class="edit-btn" data-type="goal" data-id="${g.id}">✏️</button>
                        <button class="delete-btn" data-type="goal" data-id="${g.id}">&times;</button>
                    </td>
                `;
                goalsList.appendChild(row);
            });

            goalsList.removeEventListener('click', handleGoalTableClick);
            goalsList.addEventListener('click', handleGoalTableClick);

            function handleGoalTableClick(e) {
                const target = e.target;
                const id = target.getAttribute('data-id');
                const type = target.getAttribute('data-type');

                if (type === 'goal') {
                    if (target.classList.contains('delete-btn')) {
                        const targetGoal = dataManager.appData.goals.find(g => g.id === id);
                        if (!targetGoal) return;

                        ui.showCustomConfirm(
                            `Tem certeza que deseja remover a meta "${targetGoal.description}"?`,
                            async () => {
                                await dataManager.deleteGoal(id);
                                ui.showCustomAlert('Meta removida com sucesso!', 'Removido');
                                render.renderAllViews();
                            },
                            () => {},
                            'Confirmar Exclusão'
                        );
                    } else if (target.classList.contains('edit-btn')) {
                        goalManager.loadGoalForEdit(id);
                    }
                }
            }
        },

        renderJournalEntries: () => { 
            if (!journalEntriesListDiv) return;
            journalEntriesListDiv.innerHTML = '';

            const sortedEntries = [...dataManager.appData.journalEntries].sort((a, b) => new Date(b.date) - new Date(a.date));

            if (sortedEntries.length === 0) {
                journalEntriesListDiv.innerHTML = '<p class="text-center">Nenhuma entrada no diário ainda. Comece a registrar seus pensamentos!</p>';
                return;
            }

            sortedEntries.forEach(entry => {
                const card = document.createElement('div');
                card.className = 'card';
                card.style.marginBottom = '10px';
                card.innerHTML = `
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <h4 style="margin: 0; color: var(--accent-color);">${entry.date}</h4>
                        <div>
                            <button class="edit-btn" data-type="journal" data-id="${entry.id}">✏️</button>
                            <button class="delete-btn" data-type="journal" data-id="${entry.id}">&times;</button>
                        </div>
                    </div>
                    <p style="white-space: pre-wrap; margin-top: 10px; color: var(--text-color-light);">${entry.notes}</p>
                `;
                journalEntriesListDiv.appendChild(card);
            });

            journalEntriesListDiv.removeEventListener('click', handleJournalEntryClick);
            journalEntriesListDiv.addEventListener('click', handleJournalEntryClick);

            function handleJournalEntryClick(e) {
                const target = e.target;
                const id = target.getAttribute('data-id');
                const type = target.getAttribute('data-type');

                if (type === 'journal') {
                    if (target.classList.contains('delete-btn')) {
                        const targetEntry = dataManager.appData.journalEntries.find(e => e.id === id);
                        if (!targetEntry) return;

                        ui.showCustomConfirm(
                            `Tem certeza que deseja remover a entrada do diário de ${targetEntry.date}?`,
                            async () => {
                                await dataManager.deleteJournalEntry(id);
                                ui.showCustomAlert('Entrada do diário removida com sucesso!', 'Removido');
                                render.renderAllViews();
                            },
                            () => {},
                            'Confirmar Exclusão'
                        );
                    } else if (target.classList.contains('edit-btn')) {
                        journalManager.loadJournalEntryForEdit(id);
                    }
                }
            }
        },

        renderStudyResources: () => { 
            const studyResourcesList = document.getElementById('study-resources-list');
            if (!studyResourcesList) return;
            studyResourcesList.innerHTML = '';

            const sortedResources = [...dataManager.appData.studyResources].sort((a, b) => {
                const dateA = a.completionDate ? new Date(a.completionDate) : new Date(0); 
                const dateB = b.completionDate ? new Date(b.completionDate) : new Date(0);
                return dateB - dateA; 
            });

            if (sortedResources.length === 0) {
                studyResourcesList.innerHTML = '<tr><td colspan="5" class="text-center">Nenhum recurso de estudo adicionado ainda.</td></tr>';
                return;
            }

            sortedResources.forEach(res => {
                const row = document.createElement('tr');
                const linkHtml = res.link ? `<a href="${res.link}" target="_blank" style="color: var(--accent-color); text-decoration: underline;">Link</a>` : 'N/A';
                const completionDate = res.completionDate || 'Não Concluído';
                row.innerHTML = `
                    <td>${res.title}</td>
                    <td>${res.type}</td>
                    <td>${res.author || 'N/A'}</td>
                    <td>${completionDate}</td>
                    <td>
                        <button class="edit-btn" data-type="study" data-id="${res.id}">✏️</button>
                        <button class="delete-btn" data-type="study" data-id="${res.id}">&times;</button>
                    </td>
                `;
                studyResourcesList.appendChild(row);
            });

            studyResourcesList.removeEventListener('click', handleStudyResourceClick);
            studyResourcesList.addEventListener('click', handleStudyResourceClick);

            function handleStudyResourceClick(e) {
                const target = e.target;
                const id = target.getAttribute('data-id');
                const type = target.getAttribute('data-type');

                if (type === 'study') {
                    if (target.classList.contains('delete-btn')) {
                        const targetResource = dataManager.appData.studyResources.find(r => r.id === id);
                        if (!targetResource) return;

                        ui.showCustomConfirm(
                            `Tem certeza que deseja remover o recurso de estudo "${targetResource.title}"?`,
                            async () => {
                                await dataManager.deleteStudyResource(id);
                                ui.showCustomAlert('Recurso removido com sucesso!', 'Removido');
                                render.renderAllViews();
                            },
                            () => {},
                            'Confirmar Exclusão'
                        );
                    } else if (target.classList.contains('edit-btn')) {
                        studyManager.loadStudyResourceForEdit(id);
                    }
                }
            }
        },

        renderSoftwareList: () => { 
            const softwareList = document.getElementById('software-list');
            if (!softwareList) return;
            softwareList.innerHTML = '';

            const sortedSoftware = [...dataManager.appData.software].sort((a, b) => a.name.localeCompare(b.name));

            if (sortedSoftware.length === 0) {
                softwareList.innerHTML = '<tr><td colspan="5" class="text-center">Nenhuma ferramenta adicionada ainda.</td></tr>';
                return;
            }

            sortedSoftware.forEach(s => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${s.name}</td>
                    <td>R$ ${s.cost.toFixed(2)}</td>
                    <td>${s.purchaseDate || 'N/A'}</td>
                    <td>${s.expirationDate || 'N/A'}</td>
                    <td>
                        <button class="edit-btn" data-type="software" data-id="${s.id}">✏️</button>
                        <button class="delete-btn" data-type="software" data-id="${s.id}">&times;</button>
                    </td>
                `;
                softwareList.appendChild(row);
            });

            softwareList.removeEventListener('click', handleSoftwareClick);
            softwareList.addEventListener('click', handleSoftwareClick);

            function handleSoftwareClick(e) {
                const target = e.target;
                const id = target.getAttribute('data-id');
                const type = target.getAttribute('data-type');

                if (type === 'software') {
                    if (target.classList.contains('delete-btn')) {
                        const targetSoftware = dataManager.appData.software.find(s => s.id === id);
                        if (!targetSoftware) return;

                        ui.showCustomConfirm(
                            `Tem certeza que deseja remover a ferramenta "${targetSoftware.name}"?`,
                            async () => {
                                await dataManager.deleteSoftware(id);
                                ui.showCustomAlert('Ferramenta removida com sucesso!', 'Removido');
                                render.renderAllViews();
                            },
                            () => {},
                            'Confirmar Exclusão'
                        );
                    } else if (target.classList.contains('edit-btn')) {
                        softwareManager.loadSoftwareForEdit(id);
                    }
                }
            }
        },

        renderReports: () => {
            let totalBuyins = dataManager.appData.tournaments.reduce((sum, t) => sum + (t.buyin * (t.reentries + 1)), 0);
            let totalPayouts = dataManager.appData.tournaments.reduce((sum, t) => sum + t.payout, 0);
            let totalProfitTournaments = totalPayouts - totalBuyins;
            
            let totalSoftwareCost = dataManager.appData.software.reduce((sum, s) => sum + s.cost, 0); 

            let totalProfitOverall = totalProfitTournaments - totalSoftwareCost; 
            let roi = totalBuyins > 0 ? ((totalProfitTournaments / totalBuyins) * 100).toFixed(2) : 0; 

            if (document.getElementById('report-profit')) {
                document.getElementById('report-profit').textContent = `R$ ${totalProfitOverall.toFixed(2)}`;
            }
            if (document.getElementById('report-buyins')) {
                document.getElementById('report-buyins').textContent = `R$ ${totalBuyins.toFixed(2)}`;
            }
            if (document.getElementById('report-payouts')) {
                document.getElementById('report-payouts').textContent = `R$ ${totalPayouts.toFixed(2)}`;
            }
            if (document.getElementById('report-roi')) {
                document.getElementById('report-roi').textContent = `${roi}%`;
            }

            const siteSummary = dataManager.appData.tournaments.reduce((acc, t) => {
                const totalBuyin = t.buyin * (t.reentries + 1);
                const profit = t.payout - totalBuyin;
                acc[t.site] = (acc[t.site] || 0) + profit;
                return acc;
            }, {});

            const reportSiteList = document.getElementById('report-site-list');
            if (!reportSiteList) return;
            reportSiteList.innerHTML = '';
            for (const site in siteSummary) {
                const profit = siteSummary[site];
                const listItem = document.createElement('li');
                listItem.textContent = `${site}: R$ ${profit.toFixed(2)}`;
                reportSiteList.appendChild(listItem);
            }
        },
        
        renderExportData: () => {
            const exportDataTextArea = document.getElementById('export-data');
            if (exportDataTextArea) { 
                exportDataTextArea.value = JSON.stringify(dataManager.appData, null, 2);
            }

            const exportTournamentsCSVBtn = document.getElementById('export-tournaments-csv-btn');
            const exportTransactionsCSVBtn = document.getElementById('export-transactions-csv-btn');
            const importDataBtn = document.getElementById('import-data-btn'); 

            if (exportTournamentsCSVBtn) {
                exportTournamentsCSVBtn.removeEventListener('click', exportCSV.exportTournamentsToCSV);
                exportTournamentsCSVBtn.addEventListener('click', exportCSV.exportTournamentsToCSV);
            }
            if (exportTransactionsCSVBtn) {
                exportTransactionsCSVBtn.removeEventListener('click', exportCSV.exportTransactionsToCSV);
                exportTransactionsCSVBtn.addEventListener('click', exportCSV.exportTransactionsToCSV);
            }
            if (importDataBtn) { 
                importDataBtn.removeEventListener('click', importManager.importJsonData);
                importDataBtn.addEventListener('click', importManager.importJsonData);
            }
        },

        renderSiteOptions: () => {
            const tournamentSiteSelect = document.getElementById('tournament-site');
            const transactionSiteSelectEl = document.getElementById('transaction-site');
            const initialBankrollSiteSelectEl = document.getElementById('initial-bankroll-site-select');
            const tournamentFilterSiteEl = document.getElementById('tournament-filter-site');
            const transactionFilterSiteEl = document.getElementById('transaction-filter-site');

            const selectElements = [
                tournamentSiteSelect, 
                transactionSiteSelectEl, 
                initialBankrollSiteSelectEl, 
                tournamentFilterSiteEl,
                transactionFilterSiteEl
            ].filter(Boolean); // Filter out any null elements if they don't exist in HTML

            selectElements.forEach(selectEl => {
                selectEl.innerHTML = '';

                const defaultOption = document.createElement('option');
                defaultOption.value = "";
                defaultOption.textContent = "Selecione o site";
                defaultOption.disabled = true;
                defaultOption.selected = true;
                selectEl.appendChild(defaultOption.cloneNode(true));
            });
            
            // Adiciona opção "Todos os Sites" para os filtros
            if (tournamentFilterSiteEl) {
                const allOption = document.createElement('option');
                allOption.value = "";
                allOption.textContent = "Todos os Sites";
                tournamentFilterSiteEl.appendChild(allOption);
            }
            if (transactionFilterSiteEl) { 
                const allOption = document.createElement('option');
                allOption.value = "";
                allOption.textContent = "Todos os Sites";
                transactionFilterSiteEl.appendChild(allOption);
            }

            const sortedSites = [...dataManager.appData.sites].sort(); 
            sortedSites.forEach(site => {
                selectElements.forEach(selectEl => {
                    if (selectEl) {
                        const option = document.createElement('option');
                        option.value = site;
                        option.textContent = site;
                        selectEl.appendChild(option);
                    }
                });
            });

            if (initialBankrollSiteSelectEl) {
                initialBankrollSiteSelectEl.removeEventListener('change', manageBankrollForm.updateInitialBankrollAmountInput);
                initialBankrollSiteSelectEl.addEventListener('change', manageBankrollForm.updateInitialBankrollAmountInput);
            }

            // Setup listeners for date range filters (only once on init)
            // Listeners for custom date inputs should trigger render.renderAllViews
            if (tournamentFilterStartDate) tournamentFilterStartDate.addEventListener('change', render.renderAllViews);
            if (tournamentFilterEndDate) tournamentFilterEndDate.addEventListener('change', render.renderAllViews);
            if (transactionFilterStartDate) transactionFilterStartDate.addEventListener('change', render.renderAllViews);
            if (transactionFilterEndDate) transactionFilterEndDate.addEventListener('change', render.renderAllViews);

            if (applyTournamentFilterBtn) {
                applyTournamentFilterBtn.removeEventListener('click', render.renderAllViews);
                applyTournamentFilterBtn.addEventListener('click', render.renderAllViews);
            }
            // Date range select itself triggers render.renderAllViews through dateRangeManager.setupDateRangeFilters
            if (tournamentFilterSite) {
                tournamentFilterSite.removeEventListener('change', render.renderAllViews);
                tournamentFilterSite.addEventListener('change', render.renderAllViews);
            }
            if (clearTournamentFiltersBtn) {
                clearTournamentFiltersBtn.removeEventListener('click', filterManager.clearTournamentFilters);
                clearTournamentFiltersBtn.addEventListener('click', filterManager.clearTournamentFilters);
            }

            // Listeners para filtros de transação 
            if (applyTransactionFilterBtn) {
                applyTransactionFilterBtn.removeEventListener('click', render.renderAllViews);
                applyTransactionFilterBtn.addEventListener('click', render.renderAllViews);
            }
            // Date range select itself triggers render.renderAllViews
            if (transactionFilterSite) {
                transactionFilterSite.removeEventListener('change', render.renderAllViews);
                transactionFilterSite.addEventListener('change', render.renderAllViews);
            }
            if (transactionFilterType) {
                transactionFilterType.removeEventListener('change', render.renderAllViews);
                transactionFilterType.addEventListener('change', render.renderAllViews);
            }
            if (clearTransactionFiltersBtn) { 
                clearTransactionFiltersBtn.removeEventListener('click', filterManager.clearTransactionFilters);
                clearTransactionFiltersBtn.addEventListener('click', filterManager.clearTransactionFilters);
            }
        },

        renderActiveSiteList: () => {
            if (!activeSiteList) return;
            activeSiteList.innerHTML = '';
            const sortedSites = [...dataManager.appData.sites].sort(); 

            if (sortedSites.length === 0) {
                activeSiteList.innerHTML = '<li style="text-align: center;">Nenhuma sala cadastrada.</li>';
                return;
            }

            sortedSites.forEach(site => {
                const listItem = document.createElement('li');
                listItem.innerHTML = `
                    <span>${site}</span>
                    <div>
                        <button class="delete-site-btn" data-site="${site}">Remover</button>
                    </div>
                `;
                activeSiteList.appendChild(listItem);
            });

            // Add event listener for delete buttons
            activeSiteList.querySelectorAll('.delete-site-btn').forEach(button => {
                button.addEventListener('click', async (e) => {
                    const siteToRemove = e.target.dataset.site;
                    ui.showCustomConfirm(
                        `Tem certeza que deseja remover a sala "${siteToRemove}"? Isso removerá também todos os dados de bankroll inicial associados a ela.`,
                        async () => {
                            ui.showLoading('Removendo sala...');
                            await dataManager.removeSite(siteToRemove);
                            ui.hideLoading();
                            await ui.showCustomAlert(`Sala "${siteToRemove}" removida com sucesso!`, 'Removido');
                            render.renderAllViews();
                        },
                        () => {},
                        'Confirmar Remoção de Sala'
                    );
                });
            });
        },

        renderSiteBankrolls: () => {
            if (!siteCurrentBankrollList) return;
            siteCurrentBankrollList.innerHTML = '';

            const initialBankrolls = dataManager.appData.initialBankrolls;
            const tournaments = dataManager.appData.tournaments;
            const transactions = dataManager.appData.transactions;

            const sitesWithBankrollData = {};

            // Calculate profit/loss from tournaments per site
            tournaments.forEach(t => {
                const totalBuyin = t.buyin * (t.reentries + 1);
                const profit = t.payout - totalBuyin;
                sitesWithBankrollData[t.site] = (sitesWithBankrollData[t.site] || 0) + profit;
            });

            // Incorporate transactions per site
            transactions.forEach(tx => {
                if (tx.type === 'Depósito') {
                    sitesWithBankrollData[tx.site] = (sitesWithBankrollData[tx.site] || 0) + tx.amount;
                } else if (tx.type === 'Saque') {
                    sitesWithBankrollData[tx.site] = (sitesWithBankrollData[tx.site] || 0) - tx.amount;
                }
            });

            // Combine with initial bankrolls and render
            let hasData = false;
            for (const siteName of dataManager.appData.sites) {
                const initial = initialBankrolls[siteName] || 0;
                const netChange = sitesWithBankrollData[siteName] || 0;
                const currentBalance = initial + netChange;
                hasData = true;

                const card = document.createElement('div');
                card.className = 'site-bankroll-card card';
                const balanceClass = currentBalance >= 0 ? 'positive' : 'negative';

                card.innerHTML = `
                    <h4>${siteName}</h4>
                    <div class="metric-row">
                        <span class="metric-label">Bankroll Inicial:</span>
                        <span class="metric-value">R$ ${initial.toFixed(2)}</span>
                    </div>
                    <div class="metric-row">
                        <span class="metric-label">Lucro/Prejuízo (Torneios):</span>
                        <span class="metric-value ${netChange >= 0 ? 'positive' : 'negative'}">R$ ${netChange.toFixed(2)}</span>
                    </div>
                    <div class="metric-row">
                        <span class="metric-label">Saldo Atual:</span>
                        <span class="metric-value ${balanceClass}">R$ ${currentBalance.toFixed(2)}</span>
                    </div>
                `;
                siteCurrentBankrollList.appendChild(card);
            }

            if (!hasData) {
                siteCurrentBankrollList.innerHTML = '<p class="text-center">Nenhum dado de bankroll por sala para exibir. Adicione salas e transações.</p>';
            }

            if (bankrollTotalBalanceDisplay) {
                bankrollTotalBalanceDisplay.textContent = `R$ ${dataManager.calculateBankroll().toFixed(2)}`;
                bankrollTotalBalanceDisplay.parentElement.classList.toggle('positive', dataManager.calculateBankroll() >= 0);
                bankrollTotalBalanceDisplay.parentElement.classList.toggle('negative', dataManager.calculateBankroll() < 0);
            }
        },

        renderDashboardCharts: () => {
            const profitLossOverTimeCtx = document.getElementById('profitLossOverTimeChart');
            const profitLossBySiteCtx = document.getElementById('profitLossBySiteChart');

            // Data for Profit/Loss Over Time Chart
            const aggregatedData = {};
            dataManager.appData.tournaments.forEach(t => {
                const date = t.date;
                const profit = t.payout - (t.buyin * (t.reentries + 1));
                if (!aggregatedData[date]) {
                    aggregatedData[date] = 0;
                }
                aggregatedData[date] += profit;
            });

            // Sort dates
            const sortedDates = Object.keys(aggregatedData).sort((a, b) => new Date(a) - new Date(b));
            const cumulativeProfitLoss = [];
            let currentCumulative = 0;
            sortedDates.forEach(date => {
                currentCumulative += aggregatedData[date];
                cumulativeProfitLoss.push(currentCumulative);
            });

            if (bankrollEvolutionChartInstance) {
                bankrollEvolutionChartInstance.destroy();
            }
            if (profitLossOverTimeCtx) {
                bankrollEvolutionChartInstance = new Chart(profitLossOverTimeCtx, {
                    type: 'line',
                    data: {
                        labels: sortedDates,
                        datasets: [{
                            label: 'Evolução do Lucro/Prejuízo (R$)',
                            data: cumulativeProfitLoss,
                            borderColor: getCssVariable('--accent-color'),
                            backgroundColor: 'rgba(97, 218, 251, 0.2)',
                            fill: true,
                            tension: 0.1
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                            x: {
                                type: 'time', 
                                time: {
                                    unit: 'day',
                                    tooltipFormat: 'dd/MM/yyyy',
                                    displayFormats: {
                                        day: 'dd/MM'
                                    }
                                },
                                title: {
                                    display: true,
                                    text: 'Data'
                                },
                                ticks: {
                                    color: getCssVariable('--text-color-medium')
                                },
                                grid: {
                                    color: getCssVariable('--border-color')
                                }
                            },
                            y: {
                                beginAtZero: true,
                                title: {
                                    display: true,
                                    text: 'Lucro/Prejuízo (R$)'
                                },
                                ticks: {
                                    color: getCssVariable('--text-color-medium')
                                },
                                grid: {
                                    color: getCssVariable('--border-color')
                                }
                            }
                        }
                    }
                });
            }

            // Data for Profit/Loss By Site Chart
            const profitLossBySite = {};
            dataManager.appData.tournaments.forEach(t => {
                const site = t.site;
                const profit = t.payout - (t.buyin * (t.reentries + 1));
                if (!profitLossBySite[site]) {
                    profitLossBySite[site] = 0;
                }
                profitLossBySite[site] += profit;
            });

            const siteLabels = Object.keys(profitLossBySite);
            const siteProfits = Object.values(profitLossBySite);

            const backgroundColors = siteProfits.map(profit => 
                profit >= 0 ? getCssVariable('--green-positive') : getCssVariable('--red-negative')
            );

            if (profitLossBySiteChartInstance) {
                profitLossBySiteChartInstance.destroy();
            }
            if (profitLossBySiteCtx) {
                profitLossBySiteChartInstance = new Chart(profitLossBySiteCtx, {
                    type: 'bar',
                    data: {
                        labels: siteLabels,
                        datasets: [{
                            label: 'Lucro/Prejuízo por Sala (R$)',
                            data: siteProfits,
                            backgroundColor: backgroundColors,
                            borderColor: backgroundColors.map(color => color.replace('0.2', '1')),
                            borderWidth: 1
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                            x: {
                                title: {
                                    display: true,
                                    text: 'Sala de Poker'
                                },
                                ticks: {
                                    color: getCssVariable('--text-color-medium')
                                },
                                grid: {
                                    color: getCssVariable('--border-color')
                                }
                            },
                            y: {
                                beginAtZero: true,
                                title: {
                                    display: true,
                                    text: 'Lucro/Prejuízo (R$)'
                                },
                                ticks: {
                                    color: getCssVariable('--text-color-medium')
                                },
                                grid: {
                                    color: getCssVariable('--border-color')
                                }
                            }
                        }
                    }
                });
            }
        },

        renderAllViews: () => {
            render.renderDashboard();
            render.renderTournamentsTable();
            render.renderTransactionsTable();
            render.renderReports();
            render.renderExportData();
            render.renderSiteOptions();
            render.renderActiveSiteList(); 
            render.renderSiteBankrolls();
            render.renderDashboardCharts();
            render.renderGoalsTable(); 
            render.renderJournalEntries(); 
            render.renderStudyResources(); 
            render.renderSoftwareList(); 

            // Reset forms after rendering
            if (calcCurrentBankrollInput) calcCurrentBankrollInput.value = '';
            if (calcRiskPercentageInput) calcRiskPercentageInput.value = '1';
            if (suggestedBuyinSpan) suggestedBuyinSpan.textContent = 'R$ 0,00';
            if (buyinWarningsSpan) {
                buyinWarningsSpan.textContent = 'Nenhum';
                buyinWarningsSpan.classList.remove('warning');
            }
            tournamentForm.resetTournamentForm();
            transactionForm.resetTransactionForm();
            goalManager.resetGoalForm(); 
            journalManager.resetJournalForm(); 
            studyManager.resetStudyResourceForm(); 
            softwareManager.resetSoftwareForm(); 
            importDataJsonInput.value = ''; // Clear import textarea
        }
    };

    const getCssVariable = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

    // --- 7. Gestão de Formulários ---
    const tournamentForm = {
        loadTournamentForEdit: (id) => {
            const tournament = dataManager.appData.tournaments.find(t => t.id === id);
            if (tournament) {
                dateInput.value = tournament.date;
                siteSelect.value = tournament.site;
                nameInput.value = tournament.tournamentName;
                buyinInput.value = tournament.buyin;
                reentriesInput.value = tournament.reentries;
                payoutInput.value = tournament.payout;
                tournamentNotesInput.value = tournament.notes || ''; 

                addTournamentForm.dataset.editId = id;
                if (submitTournamentBtn) submitTournamentBtn.textContent = 'Atualizar Torneio';
                ui.clearAllValidationMessages();
                viewManager.showView('tournaments'); 
            }
        },
        resetTournamentForm: () => {
            if (addTournamentForm) addTournamentForm.reset();
            delete addTournamentForm.dataset.editId;
            if (submitTournamentBtn) submitTournamentBtn.textContent = 'Adicionar Torneio';
            ui.clearAllValidationMessages();
            const today = new Date().toISOString().split('T')[0];
            if (dateInput) {
                dateInput.value = today;
            }
            if (siteSelect) {
                siteSelect.value = '';
            }
            if (tournamentNotesInput) { 
                tournamentNotesInput.value = '';
            }
        },
        init: () => {
            if (addTournamentForm) {
                addTournamentForm.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    ui.clearAllValidationMessages();

                    let isValid = true;

                    isValid = ui.validateField(dateInput, !!dateInput.value, 'Data é obrigatória.') && isValid;
                    isValid = ui.validateField(siteSelect, !!siteSelect.value, 'Selecione um site.') && isValid;
                    isValid = ui.validateField(nameInput, !!nameInput.value.trim(), 'Nome do torneio é obrigatório.') && isValid;
                    isValid = ui.validateField(buyinInput, !isNaN(parseFloat(buyinInput.value)) && parseFloat(buyinInput.value) >= 0, 'Buy-in deve ser um número positivo.') && isValid;
                    isValid = ui.validateField(reentriesInput, !isNaN(parseInt(reentriesInput.value)) && parseInt(reentriesInput.value) >= 0, 'Re-entradas deve ser um número inteiro não negativo.') && isValid;
                    isValid = ui.validateField(payoutInput, !isNaN(parseFloat(payoutInput.value)) && parseFloat(payoutInput.value) >= 0, 'Premiação deve ser um número positivo ou zero.') && isValid;

                    if (!isValid) {
                        await ui.showCustomAlert('Por favor, corrija os erros no formulário.', 'Erro de Validação');
                        return;
                    }

                    ui.showLoading('Salvando torneio...');
                    const idToUse = addTournamentForm.dataset.editId || Date.now().toString();

                    const tournamentData = {
                        id: idToUse,
                        date: dateInput.value,
                        site: siteSelect.value,
                        format: 'MTT', // Always MTT now
                        tournamentName: nameInput.value, 
                        buyin: parseFloat(buyinInput.value),
                        reentries: parseInt(reentriesInput.value),
                        payout: parseFloat(payoutInput.value),
                        notes: tournamentNotesInput.value.trim() 
                    };

                    await dataManager.saveTournament(tournamentData);
                    
                    ui.hideLoading();
                    await ui.showCustomAlert(`Torneio ${addTournamentForm.dataset.editId ? 'atualizado' : 'adicionado'} com sucesso!`, 'Sucesso!');
                    render.renderAllViews();
                    tournamentForm.resetTournamentForm();
                });
            }

            if (tournamentResetBtn) {
                tournamentResetBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    ui.showCustomConfirm(
                        'Tem certeza que deseja limpar todos os campos do formulário de torneio?',
                        () => tournamentForm.resetTournamentForm(),
                        () => {}
                    );
                });
            }
        }
    };

    const transactionForm = {
        loadTransactionForEdit: (id) => {
            const transaction = dataManager.appData.transactions.find(t => t.id === id);
            if (transaction) {
                transactionDateInput.value = transaction.date;
                transactionSiteSelect.value = transaction.site;
                transactionAmountInput.value = transaction.amount;
                transactionNotesInput.value = transaction.notes || ''; 
                if (transactionFormEl) { 
                    transactionFormEl.dataset.editId = id;
                }
                if (addDepositBtn) addDepositBtn.textContent = 'Atualizar Depósito';
                if (addWithdrawBtn) addWithdrawBtn.textContent = 'Atualizar Saque';
                if (addDepositBtn) addDepositBtn.dataset.originalType = transaction.type; 
                if (addWithdrawBtn) addWithdrawBtn.dataset.originalType = transaction.type; 
                ui.clearAllValidationMessages();
                viewManager.showView('transactions'); 
            }
        },
        resetTransactionForm: () => {
            if (transactionFormEl) transactionFormEl.reset();
            delete transactionFormEl.dataset.editId;
            if (addDepositBtn) addDepositBtn.textContent = 'Depósito';
            if (addWithdrawBtn) addWithdrawBtn.textContent = 'Saque';
            delete addDepositBtn.dataset.originalType;
            delete addWithdrawBtn.dataset.originalType;
            ui.clearAllValidationMessages();
            const today = new Date().toISOString().split('T')[0];
            if (transactionDateInput) {
                transactionDateInput.value = today;
            }
            if (transactionSiteSelect) {
                transactionSiteSelect.value = '';
            }
            if (transactionAmountInput) {
                transactionAmountInput.value = '';
            }
            if (transactionNotesInput) { 
                transactionNotesInput.value = '';
            }
        },
        addTransaction: async (type) => {
            ui.clearAllValidationMessages();

            let isValid = true;

            isValid = ui.validateField(transactionDateInput, !!transactionDateInput.value, 'Data é obrigatória.') && isValid;
            isValid = ui.validateField(transactionSiteSelect, !!transactionSiteSelect.value, 'Selecione um site.') && isValid;
            isValid = ui.validateField(transactionAmountInput, !isNaN(parseFloat(transactionAmountInput.value)) && parseFloat(transactionAmountInput.value) > 0, 'Valor deve ser um número positivo.') && isValid;
            
            if (!isValid) {
                await ui.showCustomAlert('Por favor, corrija os erros no formulário.', 'Erro de Validação');
                return;
            }

            ui.showLoading('Registrando transação...');
            
            const idToUse = transactionFormEl.dataset.editId || Date.now().toString();

            const transactionData = {
                id: idToUse,
                date: transactionDateInput.value,
                site: transactionSiteSelect.value,
                type: type,
                amount: parseFloat(transactionAmountInput.value),
                notes: transactionNotesInput.value.trim() 
            };

            await dataManager.saveTransaction(transactionData);
            
            ui.hideLoading();
            await ui.showCustomAlert(`Transação de ${type} de R$ ${transactionData.amount.toFixed(2)} ${transactionFormEl.dataset.editId ? 'atualizada' : 'registrada'} com sucesso!`, 'Sucesso!');
            render.renderAllViews();
            transactionForm.resetTransactionForm();
        },
        init: () => {
            if (addDepositBtn) {
                addDepositBtn.addEventListener('click', () => {
                    transactionForm.addTransaction('Depósito');
                });
            }

            if (addWithdrawBtn) {
                addWithdrawBtn.addEventListener('click', () => {
                    transactionForm.addTransaction('Saque');
                });
            }

            if (transactionResetBtn) {
                transactionResetBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    ui.showCustomConfirm(
                        'Tem certeza que deseja limpar todos os campos do formulário de transação?',
                        () => transactionForm.resetTransactionForm(),
                        () => {}
                    );
                });
            }
        }
    };

    const goalManager = { 
        loadGoalForEdit: (id) => {
            const goal = dataManager.appData.goals.find(g => g.id === id);
            if (goal) {
                goalDescriptionInput.value = goal.description;
                goalTargetAmountInput.value = goal.targetAmount || '';
                goalDueDateInput.value = goal.dueDate || '';

                addGoalForm.dataset.editId = id;
                if (addGoalButton) addGoalButton.textContent = 'Atualizar Meta';
                ui.clearAllValidationMessages();
                viewManager.showView('goals');
            }
        },
        resetGoalForm: () => {
            if (addGoalForm) addGoalForm.reset();
            delete addGoalForm.dataset.editId;
            if (addGoalButton) addGoalButton.textContent = 'Adicionar Meta';
            ui.clearAllValidationMessages();
            if (goalDescriptionInput) goalDescriptionInput.value = '';
            if (goalTargetAmountInput) goalTargetAmountInput.value = '';
            if (goalDueDateInput) goalDueDateInput.value = '';
        },
        addGoal: async () => {
            ui.clearAllValidationMessages();

            const description = goalDescriptionInput.value.trim();
            const targetAmount = goalTargetAmountInput.value ? parseFloat(goalTargetAmountInput.value) : null;
            const dueDate = goalDueDateInput.value || null;

            let isValid = ui.validateField(goalDescriptionInput, !!description, 'Descrição da meta é obrigatória.');

            if (goalTargetAmountInput.value && (isNaN(targetAmount) || targetAmount < 0)) {
                ui.setValidationMessage(goalTargetAmountInput, 'Valor alvo deve ser um número positivo ou vazio.', false);
                isValid = false;
            } else {
                ui.setValidationMessage(goalTargetAmountInput, '', true);
            }

            if (!isValid) {
                await ui.showCustomAlert('Por favor, corrija os erros no formulário.', 'Erro de Validação');
                return;
            }

            ui.showLoading('Salvando meta...');
            const idToUse = addGoalForm.dataset.editId || Date.now().toString();

            const goalData = {
                id: idToUse,
                description: description,
                targetAmount: targetAmount,
                dueDate: dueDate
            };

            await dataManager.saveGoal(goalData);
            
            ui.hideLoading();
            await ui.showCustomAlert(`Meta ${addGoalForm.dataset.editId ? 'atualizada' : 'adicionada'} com sucesso!`, 'Sucesso!');
            render.renderAllViews();
            goalManager.resetGoalForm();
        },
        init: () => {
            if (addGoalForm) {
                addGoalForm.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    goalManager.addGoal();
                });
            }
            if (goalResetBtn) {
                goalResetBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    ui.showCustomConfirm(
                        'Tem certeza que deseja limpar todos os campos do formulário de meta?',
                        () => goalManager.resetGoalForm(),
                        () => {}
                    );
                });
            }
        }
    };

    const journalManager = { 
        loadJournalEntryForEdit: (id) => {
            const entry = dataManager.appData.journalEntries.find(e => e.id === id);
            if (entry) {
                journalDateInput.value = entry.date;
                journalNotesInput.value = entry.notes || '';

                addJournalEntryForm.dataset.editId = id;
                if (submitJournalBtn) submitJournalBtn.textContent = 'Atualizar Entrada';
                ui.clearAllValidationMessages();
                viewManager.showView('journal');
            }
        },
        resetJournalForm: () => {
            if (addJournalEntryForm) addJournalEntryForm.reset();
            delete addJournalEntryForm.dataset.editId;
            if (submitJournalBtn) submitJournalBtn.textContent = 'Adicionar Entrada';
            ui.clearAllValidationMessages(); 
            const today = new Date().toISOString().split('T')[0];
            if (journalDateInput) journalDateInput.value = today;
            if (journalNotesInput) journalNotesInput.value = '';
        },
        addJournalEntry: async () => {
            ui.clearAllValidationMessages();

            let isValid = true;
            isValid = ui.validateField(journalDateInput, !!journalDateInput.value, 'Data é obrigatória.') && isValid;
            isValid = ui.validateField(journalNotesInput, !!journalNotesInput.value.trim(), 'Notas não podem estar vazias.') && isValid;

            if (!isValid) {
                await ui.showCustomAlert('Por favor, corrija os erros no formulário.', 'Erro de Validação');
                return;
            }

            ui.showLoading('Salvando entrada do diário...');
            const idToUse = addJournalEntryForm.dataset.editId || Date.now().toString();

            const entryData = {
                id: idToUse,
                date: journalDateInput.value,
                notes: journalNotesInput.value.trim()
            };

            await dataManager.saveJournalEntry(entryData);
            
            ui.hideLoading();
            await ui.showCustomAlert(`Entrada do diário ${addJournalEntryForm.dataset.editId ? 'atualizada' : 'adicionada'} com sucesso!`, 'Sucesso!');
            render.renderAllViews();
            journalManager.resetJournalForm();
        },
        init: () => {
            if (addJournalEntryForm) {
                addJournalEntryForm.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    journalManager.addJournalEntry();
                });
            }
            if (journalResetBtn) {
                journalResetBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    ui.showCustomConfirm(
                        'Tem certeza que deseja limpar todos os campos do formulário do diário?',
                        () => journalManager.resetJournalForm(),
                        () => {}
                    );
                });
            }
        }
    };

    const studyManager = { 
        loadStudyResourceForEdit: (id) => {
            const resource = dataManager.appData.studyResources.find(r => r.id === id);
            if (resource) {
                studyTitleInput.value = resource.title;
                studyTypeSelect.value = resource.type;
                studyAuthorInput.value = resource.author || '';
                studyLinkInput.value = resource.link || '';
                studyCompletionDateInput.value = resource.completionDate || '';
                studyNotesInput.value = resource.notes || '';

                addStudyResourceForm.dataset.editId = id;
                if (submitStudyResourceBtn) submitStudyResourceBtn.textContent = 'Atualizar Recurso';
                ui.clearAllValidationMessages();
                viewManager.showView('study-library');
            }
        },
        resetStudyResourceForm: () => {
            if (addStudyResourceForm) addStudyResourceForm.reset();
            delete addStudyResourceForm.dataset.editId;
            if (submitStudyResourceBtn) submitStudyResourceBtn.textContent = 'Adicionar Recurso';
            ui.clearAllValidationMessages(); 
            if (studyTitleInput) studyTitleInput.value = '';
            if (studyTypeSelect) studyTypeSelect.value = '';
            if (studyAuthorInput) studyAuthorInput.value = '';
            if (studyLinkInput) studyLinkInput.value = '';
            if (studyCompletionDateInput) studyCompletionDateInput.value = '';
            if (studyNotesInput) studyNotesInput.value = '';
        },
        addStudyResource: async () => {
            ui.clearAllValidationMessages();

            let isValid = true;
            isValid = ui.validateField(studyTitleInput, !!studyTitleInput.value.trim(), 'Título é obrigatório.') && isValid;
            isValid = ui.validateField(studyTypeSelect, !!studyTypeSelect.value, 'Tipo é obrigatório.') && isValid;

            if (!isValid) {
                await ui.showCustomAlert('Por favor, corrija os erros no formulário.', 'Erro de Validação');
                return;
            }

            ui.showLoading('Salvando recurso de estudo...');
            const idToUse = addStudyResourceForm.dataset.editId || Date.now().toString();

            const resourceData = {
                id: idToUse,
                title: studyTitleInput.value.trim(),
                type: studyTypeSelect.value,
                author: studyAuthorInput.value.trim(),
                link: studyLinkInput.value.trim(),
                completionDate: studyCompletionDateInput.value || null,
                notes: studyNotesInput.value.trim()
            };

            await dataManager.saveStudyResource(resourceData);
            
            ui.hideLoading();
            await ui.showCustomAlert(`Recurso de estudo ${addStudyResourceForm.dataset.editId ? 'atualizado' : 'adicionado'} com sucesso!`, 'Sucesso!');
            render.renderAllViews();
            studyManager.resetStudyResourceForm();
        },
        init: () => {
            if (addStudyResourceForm) {
                addStudyResourceForm.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    studyManager.addStudyResource();
                });
            }
            if (studyResourceResetBtn) {
                studyResourceResetBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    ui.showCustomConfirm(
                        'Tem certeza que deseja limpar todos os campos do formulário de recurso de estudo?',
                        () => studyManager.resetStudyResourceForm(),
                        () => {}
                    );
                });
            }
        }
    };

    const softwareManager = { 
        loadSoftwareForEdit: (id) => {
            const software = dataManager.appData.software.find(s => s.id === id);
            if (software) {
                softwareNameInput.value = software.name;
                softwareCostInput.value = software.cost;
                softwarePurchaseDateInput.value = software.purchaseDate || '';
                softwareExpirationDateInput.value = software.expirationDate || '';
                softwareNotesInput.value = software.notes || '';

                addSoftwareForm.dataset.editId = id;
                if (submitSoftwareBtn) submitSoftwareBtn.textContent = 'Atualizar Ferramenta';
                ui.clearAllValidationMessages();
                viewManager.showView('software-management');
            }
        },
        resetSoftwareForm: () => {
            if (addSoftwareForm) addSoftwareForm.reset();
            delete addSoftwareForm.dataset.editId;
            if (submitSoftwareBtn) submitSoftwareBtn.textContent = 'Adicionar Ferramenta';
            ui.clearAllValidationMessages(); 
            if (softwareNameInput) softwareNameInput.value = '';
            if (softwareCostInput) softwareCostInput.value = '0';
            if (softwarePurchaseDateInput) softwarePurchaseDateInput.value = '';
            if (softwareExpirationDateInput) softwareExpirationDateInput.value = '';
            if (softwareNotesInput) softwareNotesInput.value = '';
        },
        addSoftware: async () => {
            ui.clearAllValidationMessages();

            let isValid = true;
            isValid = ui.validateField(softwareNameInput, !!softwareNameInput.value.trim(), 'Nome da ferramenta é obrigatório.') && isValid;
            isValid = ui.validateField(softwareCostInput, !isNaN(parseFloat(softwareCostInput.value)) && parseFloat(softwareCostInput.value) >= 0, 'Custo deve ser um número positivo ou zero.') && isValid;

            if (!isValid) {
                await ui.showCustomAlert('Por favor, corrija os erros no formulário.', 'Erro de Validação');
                return;
            }

            ui.showLoading('Salvando ferramenta...');
            const idToUse = addSoftwareForm.dataset.editId || Date.now().toString();

            const softwareData = {
                id: idToUse,
                name: softwareNameInput.value.trim(),
                cost: parseFloat(softwareCostInput.value),
                purchaseDate: softwarePurchaseDateInput.value || null,
                expirationDate: softwareExpirationDateInput.value || null,
                notes: softwareNotesInput.value.trim()
            };

            await dataManager.saveSoftware(softwareData);
            
            ui.hideLoading();
            await ui.showCustomAlert(`Ferramenta ${addSoftwareForm.dataset.editId ? 'atualizada' : 'adicionada'} com sucesso!`, 'Sucesso!');
            render.renderAllViews();
            softwareManager.resetSoftwareForm();
        },
        init: () => {
            if (addSoftwareForm) {
                addSoftwareForm.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    softwareManager.addSoftware();
                });
            }
            if (softwareResetBtn) {
                softwareResetBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    ui.showCustomConfirm(
                        'Tem certeza que deseja limpar todos os campos do formulário de ferramenta?',
                        () => softwareManager.resetSoftwareForm(),
                        () => {}
                    );
                });
            }
        }
    };

    const siteManager = {
        init: () => {
            if (addSiteButton) {
                addSiteButton.addEventListener('click', async () => {
                    const newSiteName = newSiteNameInput.value.trim();
                    let isValid = ui.validateField(newSiteNameInput, !!newSiteName, 'O nome da sala não pode estar vazio.');
                    if (isValid && dataManager.appData.sites.includes(newSiteName)) {
                        ui.setValidationMessage(newSiteNameInput, `A sala "${newSiteName}" já existe.`, false);
                        isValid = false;
                    }
                    if (!isValid) return;
                    
                    ui.showLoading('Adicionando sala...');

                    await dataManager.addSite(newSiteName);
                    
                    newSiteNameInput.value = '';
                    ui.hideLoading();
                    await ui.showCustomAlert(`Sala "${newSiteName}" adicionada com sucesso!`, 'Sucesso!');
                    render.renderAllViews();
                });
            }

            if (document.getElementById('add-site-reset-btn')) {
                document.getElementById('add-site-reset-btn').addEventListener('click', (e) => {
                    e.preventDefault();
                    ui.showCustomConfirm(
                        'Tem certeza que deseja limpar o campo "Nome da Nova Sala"?',
                        () => { if (addSiteForm) addSiteForm.reset(); ui.clearAllValidationMessages(); },
                        () => {}
                    );
                });
            }
        }
    };

    const manageBankrollForm = {
        updateInitialBankrollAmountInput: (e) => {
            const selectedSite = e.target.value;
            initialBankrollAmountInput.value = dataManager.appData.initialBankrolls[selectedSite] || 0;
        },
        init: () => {
            if (setInitialBankrollButton) {
                setInitialBankrollButton.addEventListener('click', async () => {
                    const selectedSite = initialBankrollSiteSelect.value;
                    const amount = parseFloat(initialBankrollAmountInput.value);
                    let isValid = true;

                    isValid = ui.validateField(initialBankrollSiteSelect, !!selectedSite, 'Por favor, selecione uma sala.') && isValid;
                    isValid = ui.validateField(initialBankrollAmountInput, !isNaN(amount) && amount >= 0, 'Insira um valor numérico válido (maior ou igual a zero).') && isValid;

                    if (!isValid) return;

                    ui.showLoading('Salvando bankroll inicial...');

                    await dataManager.setInitialBankroll(selectedSite, amount);
                    
                    ui.hideLoading();
                    await ui.showCustomAlert(`Bankroll inicial de R$ ${amount.toFixed(2)} salvo para "${selectedSite}".`, 'Sucesso!');
                    render.renderAllViews();
                    initialBankrollAmountInput.value = '';
                    initialBankrollSiteSelect.value = '';
                });
            }

            if (document.getElementById('initial-bankroll-reset-btn')) {
                document.getElementById('initial-bankroll-reset-btn').addEventListener('click', (e) => {
                    e.preventDefault();
                    ui.showCustomConfirm(
                        'Tem certeza que deseja limpar os campos do formulário de bankroll inicial?',
                        () => { if (initialBankrollForm) initialBankrollForm.reset(); ui.clearAllValidationMessages(); },
                        () => {}
                    );
                });
            }
        }
    };

    const calculator = {
        init: () => {
            if (calculateBuyinButton) {
                calculateBuyinButton.addEventListener('click', () => {
                    ui.clearAllValidationMessages();

                    const currentBankroll = parseFloat(calcCurrentBankrollInput.value);
                    const riskPercentage = parseFloat(calcRiskPercentageInput.value);
                    let warnings = [];
                    let isValid = true;

                    isValid = ui.validateField(calcCurrentBankrollInput, !isNaN(currentBankroll) && currentBankroll > 0, 'Bankroll atual deve ser um número positivo.') && isValid;
                    isValid = ui.validateField(calcRiskPercentageInput, !isNaN(riskPercentage) && riskPercentage > 0 && riskPercentage <= 100, 'Percentual de risco inválido (0.1 a 100).') && isValid;

                    if (!isValid) {
                        if (suggestedBuyinSpan) suggestedBuyinSpan.textContent = 'R$ 0,00';
                        if (buyinWarningsSpan) {
                            buyinWarningsSpan.textContent = warnings.join(' ');
                            buyinWarningsSpan.classList.add('warning');
                        }
                        return;
                    }

                    const suggestedBuyin = (currentBankroll * (riskPercentage / 100));
                    if (suggestedBuyinSpan) suggestedBuyinSpan.textContent = `R$ ${suggestedBuyin.toFixed(2)}`;
                    if (buyinWarningsSpan) {
                        buyinWarningsSpan.textContent = 'Nenhum';
                        buyinWarningsSpan.classList.remove('warning');
                    }

                    if (suggestedBuyin < 5 && riskPercentage > 1) {
                        warnings.push('Para bankrolls muito pequenos, considere um percentual de risco menor ou um buy-in fixo.');
                    } else if (suggestedBuyin > 100 && riskPercentage > 5) {
                        warnings.push('Com buy-ins altos, um risco percentual alto pode ser arriscado. Reveja sua estratégia.');
                    } else if (riskPercentage < 1 && currentBankroll > 0) {
                        warnings.push('Risco muito baixo, pode demorar para subir de limites. Considere um pouco mais de agressividade.');
                    }

                    if (warnings.length > 0) {
                        if (buyinWarningsSpan) {
                            buyinWarningsSpan.textContent = warnings.join(' ');
                            buyinWarningsSpan.classList.add('warning');
                        }
                    }
                });
            }

            if (document.getElementById('calculator-reset-btn')) {
                document.getElementById('calculator-reset-btn').addEventListener('click', (e) => {
                    e.preventDefault();
                    ui.showCustomConfirm(
                        'Tem certeza que deseja limpar os campos da calculadora?',
                        () => {
                            if (calculatorForm) calculatorForm.reset();
                            ui.clearAllValidationMessages();
                            if (suggestedBuyinSpan) suggestedBuyinSpan.textContent = 'R$ 0,00';
                            if (buyinWarningsSpan) {
                                buyinWarningsSpan.textContent = 'Nenhum';
                                buyinWarningsSpan.classList.remove('warning');
                            }
                        },
                        () => {}
                    );
                });
            }
        }
    };

    // Módulo de Exportação CSV
    const exportCSV = {
        convertToCSV: (arr) => {
            if (arr.length === 0) return '';

            const headers = Object.keys(arr[0]).join(',');
            const rows = arr.map(obj => Object.values(obj).map(field => {
                if (typeof field === 'string' && (field.includes(',') || field.includes('"'))) {
                    return `"${field.replace(/"/g, '""')}"`;
                }
                return field;
            }).join(','));

            return [headers, ...rows].join('\n');
        },

        downloadCSV: (csvString, filename) => {
            const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            if (link.download !== undefined) { 
                const url = URL.createObjectURL(blob);
                link.setAttribute('href', url);
                link.setAttribute('download', filename);
                link.style.visibility = 'hidden';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }
        },

        exportTournamentsToCSV: () => {
            const tournamentsData = dataManager.appData.tournaments.map(t => ({
                Data: t.date,
                Site: t.site,
                Formato: t.format || 'MTT', 
                'Nome do Torneio': t.tournamentName,
                'Buy-in': t.buyin,
                'Re-entradas': t.reentries,
                Premiação: t.payout,
                'Buy-in Total': (t.buyin * (t.reentries + 1)).toFixed(2),
                'Lucro/Prejuízo': (t.payout - (t.buyin * (t.reentries + 1))).toFixed(2),
                Notas: t.notes || ''
            }));
            const csv = exportCSV.convertToCSV(tournamentsData);
            exportCSV.downloadCSV(csv, 'torneios.csv');
            ui.showCustomAlert('Dados de torneios exportados para CSV!', 'Exportação Concluída');
        },

        exportTransactionsToCSV: () => {
            const transactionsData = dataManager.appData.transactions.map(t => ({
                Data: t.date,
                Site: t.site,
                Tipo: t.type,
                Valor: t.amount.toFixed(2),
                Notas: t.notes || ''
            }));
            const csv = exportCSV.convertToCSV(transactionsData);
            exportCSV.downloadCSV(csv, 'transacoes.csv');
            ui.showCustomAlert('Dados de transações exportados para CSV!', 'Exportação Concluída');
        }
    };

    // Módulo de Importação de Dados
    const importManager = {
        importJsonData: async () => {
            const jsonData = importDataJsonInput.value.trim();
            if (!jsonData) {
                ui.showCustomAlert('Por favor, cole os dados JSON na área de texto.', 'Erro de Importação');
                return;
            }

            ui.showCustomConfirm(
                'A importação de dados irá substituir TODOS os seus dados atuais. Esta ação é IRREVERSÍVEL. Tem certeza que deseja continuar?',
                async () => {
                    ui.showLoading('Importando dados...');
                    const success = dataManager.importData(jsonData);
                    ui.hideLoading();
                    if (success) {
                        await ui.showCustomAlert('Dados importados com sucesso! A página será recarregada.', 'Sucesso!');
                        location.reload(); 
                    } else {
                        await ui.showCustomAlert('Falha ao importar dados. Verifique o formato JSON. Pode ser que o JSON esteja mal formatado ou incompleto.', 'Erro de Importação');
                    }
                },
                () => {},
                'Confirmar Importação de Dados Crítica'
            );
        }
    };

    // Módulo de Gestão de Filtros (Aprimorado com Date Ranges)
    const filterManager = {
        clearTournamentFilters: () => {
            if (tournamentFilterDateRange) tournamentFilterDateRange.value = '';
            if (tournamentCustomDateFilters) tournamentCustomDateFilters.style.display = 'none';
            if (tournamentFilterStartDate) tournamentFilterStartDate.value = '';
            if (tournamentFilterEndDate) tournamentFilterEndDate.value = '';
            if (tournamentFilterSite) tournamentFilterSite.value = '';
            render.renderAllViews();
            ui.showCustomAlert('Filtros de torneios limpos!', 'Limpeza de Filtros');
        },
        clearTransactionFilters: () => {
            if (transactionFilterDateRange) transactionFilterDateRange.value = '';
            if (transactionCustomDateFilters) transactionCustomDateFilters.style.display = 'none';
            if (transactionFilterStartDate) transactionFilterStartDate.value = '';
            if (transactionFilterEndDate) transactionFilterEndDate.value = '';
            if (transactionFilterSite) transactionFilterSite.value = '';
            if (transactionFilterType) transactionFilterType.value = '';
            render.renderAllViews();
            ui.showCustomAlert('Filtros de transações limpos!', 'Limpeza de Filtros');
        },
        getDatesForFilter: (type) => { 
            let startDate = null;
            let endDate = null;
            let rangeSelect;
            let customStartDateInput;
            let customEndDateInput;

            if (type === 'tournament') {
                rangeSelect = tournamentFilterDateRange;
                customStartDateInput = tournamentFilterStartDate;
                customEndDateInput = tournamentFilterEndDate;
            } else if (type === 'transaction') {
                rangeSelect = transactionFilterDateRange;
                customStartDateInput = transactionFilterStartDate;
                customEndDateInput = transactionFilterEndDate;
            } 
            else {
                return { startDate: null, endDate: null };
            }

            if (rangeSelect && rangeSelect.value === 'custom') {
                startDate = customStartDateInput.value;
                endDate = customEndDateInput.value;
            } else if (rangeSelect) {
                const dates = dateRangeManager.getDatesForRange(rangeSelect.value);
                startDate = dates.startDate;
                endDate = dates.endDate;
            }
            return { startDate, endDate };
        }
    };


    // --- 8. Lógica de Inicialização Principal ---
    const initApp = async () => {
        ui.showLoading('Inicializando aplicação...');
        loadData(); 
        
        const copyDataBtn = document.getElementById('copy-data-btn');
        if (copyDataBtn) {
            copyDataBtn.addEventListener('click', () => {
                const dataToCopy = document.getElementById('export-data');
                if (dataToCopy) {
                    dataToCopy.select();
                    document.execCommand('copy');
                    const originalText = copyDataBtn.textContent;
                    copyDataBtn.textContent = 'Copiado!';
                    setTimeout(() => {
                        copyDataBtn.textContent = originalText;
                    }, 2000);
                }
            });
        }

        // REMOVED: isLoggedIn check and related login screen logic
        appScreen.classList.remove('hidden'); // Always show the app screen
        ui.hideLoading();
        viewManager.setupNavigation();
        dateRangeManager.setupDateRangeFilters(); 
        viewManager.showView('dashboard'); 
        
        // REMOVED: Login button and password input event listeners

        if (menuToggleButton && sidebar) {
            menuToggleButton.addEventListener('click', () => {
                sidebar.classList.toggle('active');
            });

            sidebar.querySelectorAll('nav ul li a').forEach(link => {
                link.addEventListener('click', () => {
                    if (window.innerWidth <= 768) {
                        sidebar.classList.remove('active');
                    }
                });
            });
        }

        const today = new Date().toISOString().split('T')[0];
        
        if (transactionDateInput) {
            transactionDateInput.value = today;
        }
        if (dateInput) { 
            dateInput.value = today;
        }
        if (journalDateInput) { 
            journalDateInput.value = today;
        }
        if (softwarePurchaseDateInput) { 
            softwarePurchaseDateInput.value = today;
        }


        tournamentForm.init();
        transactionForm.init();
        goalManager.init(); 
        journalManager.init(); 
        studyManager.init(); 
        softwareManager.init(); 
        siteManager.init();
        manageBankrollForm.init();
        calculator.init();

        // Initial render of all views after everything is set up.
        render.renderAllViews();
        
        ui.hideLoading(); 
    };

    initApp(); 
});document.addEventListener('DOMContentLoaded', async () => {
    // --- 1. Variáveis Globais (referências a elementos DOM) ---
    // REMOVED: loginButton, passwordInput, loginScreen, errorMessage
    const appScreen = document.getElementById('app-screen');
    const appTitle = document.getElementById('app-title');
    const menuToggleButton = document.getElementById('menu-toggle-btn');
    const sidebar = document.querySelector('.sidebar');

    const newSiteNameInput = document.getElementById('new-site-name');
    const addSiteButton = document.getElementById('add-site-button');
    const addSiteForm = document.getElementById('add-site-form');
    const activeSiteList = document.getElementById('active-site-list'); 

    const initialBankrollSiteSelect = document.getElementById('initial-bankroll-site-select');
    const initialBankrollAmountInput = document.getElementById('initial-bankroll-amount');
    const setInitialBankrollButton = document.getElementById('set-initial-bankroll-button');
    const bankrollTotalBalanceDisplay = document.getElementById('bankroll-total-balance-display');
    const siteCurrentBankrollList = document.getElementById('site-current-bankroll-list');

    const calcCurrentBankrollInput = document.getElementById('calc-current-bankroll');
    const calcRiskPercentageInput = document.getElementById('calc-risk-percentage');
    const calculateBuyinButton = document.getElementById('calculate-buyin-button');
    const calculatorForm = document.getElementById('calculator-form');
    const suggestedBuyinSpan = document.getElementById('suggested-buyin');
    const buyinWarningsSpan = document.getElementById('buyin-warnings');

    const loadingOverlay = document.getElementById('loading-overlay');

    const customModalOverlay = document.getElementById('custom-modal-overlay');
    const customModalTitle = document.getElementById('custom-modal-title');
    const customModalMessage = document.getElementById('custom-modal-message');
    const customModalButtons = document.getElementById('custom-modal-buttons');

    // REMOVED: const correctPassword = "mtts"; // Senha para entrada no aplicativo

    // Elementos do formulário de torneios
    const addTournamentForm = document.getElementById('add-tournament-form');
    const dateInput = document.getElementById('tournament-date');
    const siteSelect = document.getElementById('tournament-site');
    const nameInput = document.getElementById('tournament-name');
    const buyinInput = document.getElementById('tournament-buyin');
    const reentriesInput = document.getElementById('tournament-reentries');
    const payoutInput = document.getElementById('tournament-payout');
    const tournamentNotesInput = document.getElementById('tournament-notes'); 
    const submitTournamentBtn = document.getElementById('submit-tournament-btn');
    const tournamentResetBtn = document.getElementById('tournament-reset-btn');
    const tournamentTotalBuyinFiltered = document.getElementById('tournament-total-buyin-filtered'); 
    const tournamentTotalPayoutFiltered = document.getElementById('tournament-total-payout-filtered'); 
    const tournamentTotalProfitFiltered = document.getElementById('tournament-total-profit-filtered'); 


    // Elementos do formulário de transações
    const transactionFormEl = document.getElementById('transaction-form');
    const transactionDateInput = document.getElementById('transaction-date');
    const transactionSiteSelect = document.getElementById('transaction-site');
    const transactionAmountInput = document.getElementById('transaction-amount');
    const transactionNotesInput = document.getElementById('transaction-notes'); 
    const addDepositBtn = document.getElementById('add-deposit-btn');
    const addWithdrawBtn = document.getElementById('add-withdraw-btn');
    const transactionResetBtn = document.getElementById('transaction-reset-btn');
    const transactionTotalAmountFiltered = document.getElementById('transaction-total-amount-filtered'); 

    // Elementos de filtro de torneios
    const tournamentFilterDateRange = document.getElementById('tournament-filter-date-range'); 
    const tournamentCustomDateFilters = document.getElementById('tournament-custom-date-filters'); 
    const tournamentFilterStartDate = document.getElementById('tournament-filter-start-date');
    const tournamentFilterEndDate = document.getElementById('tournament-filter-end-date');
    const tournamentFilterSite = document.getElementById('tournament-filter-site');
    const applyTournamentFilterBtn = document.getElementById('apply-tournament-filter-btn');
    const clearTournamentFiltersBtn = document.getElementById('clear-tournament-filters-btn');

    // Elementos de filtro de transações
    const transactionFilterDateRange = document.getElementById('transaction-filter-date-range'); 
    const transactionCustomDateFilters = document.getElementById('transaction-custom-date-filters'); 
    const transactionFilterStartDate = document.getElementById('transaction-filter-start-date');
    const transactionFilterEndDate = document.getElementById('transaction-filter-end-date');
    const transactionFilterSite = document.getElementById('transaction-filter-site');
    const transactionFilterType = document.getElementById('transaction-filter-type');
    const applyTransactionFilterBtn = document.getElementById('apply-transaction-filter-btn');
    const clearTransactionFiltersBtn = document.getElementById('clear-transaction-filters-btn');

    // Instâncias de gráficos
    let bankrollEvolutionChartInstance = null;
    let profitLossBySiteChartInstance = null;

    // Estado da ordenação da tabela de torneios
    let currentTournamentSortColumn = null;
    let currentTournamentSortDirection = 'desc';

    // Elementos de metas
    const addGoalForm = document.getElementById('add-goal-form');
    const goalDescriptionInput = document.getElementById('goal-description');
    const goalTargetAmountInput = document.getElementById('goal-target-amount');
    const goalDueDateInput = document.getElementById('goal-due-date');
    const addGoalButton = document.getElementById('add-goal-button');
    const goalResetBtn = document.getElementById('goal-reset-btn');
    const goalsListTable = document.getElementById('goals-list');
    
    // Import Data elements
    const importDataJsonInput = document.getElementById('import-data-json');
    const importDataBtn = document.getElementById('import-data-btn');

    // Journal elements
    const addJournalEntryForm = document.getElementById('add-journal-entry-form');
    const journalDateInput = document.getElementById('journal-date');
    const journalNotesInput = document.getElementById('journal-notes');
    const submitJournalBtn = document.getElementById('submit-journal-btn');
    const journalResetBtn = document.getElementById('journal-reset-btn');
    const journalEntriesListDiv = document.getElementById('journal-entries-list');

    // Study Library elements
    const addStudyResourceForm = document.getElementById('add-study-resource-form');
    const studyTitleInput = document.getElementById('study-title');
    const studyTypeSelect = document.getElementById('study-type');
    const studyAuthorInput = document.getElementById('study-author');
    const studyLinkInput = document.getElementById('study-link');
    const studyCompletionDateInput = document.getElementById('study-completion-date');
    const studyNotesInput = document.getElementById('study-notes');
    const submitStudyResourceBtn = document.getElementById('submit-study-resource-btn');
    const studyResourceResetBtn = document.getElementById('study-resource-reset-btn');
    const studyResourcesListTable = document.getElementById('study-resources-list');

    // Software Management elements
    const addSoftwareForm = document.getElementById('add-software-form');
    const softwareNameInput = document.getElementById('software-name');
    const softwareCostInput = document.getElementById('software-cost');
    const softwarePurchaseDateInput = document.getElementById('software-purchase-date');
    const softwareExpirationDateInput = document.getElementById('software-expiration-date');
    const softwareNotesInput = document.getElementById('software-notes');
    const submitSoftwareBtn = document.getElementById('submit-software-btn');
    const softwareResetBtn = document.getElementById('software-reset-btn');
    const softwareListTable = document.getElementById('software-list');


    // --- 2. Funções de Utilitário da UI (Modularização da UI) ---
    const ui = {
        showLoading: (message = 'Carregando...') => {
            if (loadingOverlay) {
                loadingOverlay.querySelector('p').textContent = message;
                loadingOverlay.classList.remove('hidden');
            }
        },

        hideLoading: () => {
            if (loadingOverlay) {
                loadingOverlay.classList.add('hidden');
            }
        },

        showCustomAlert: (message, title = 'Aviso') => {
            return new Promise(resolve => {
                if (!customModalOverlay) {
                    alert(`${title}: ${message}`); // Fallback
                    resolve();
                    return;
                }
                customModalTitle.textContent = title;
                customModalMessage.textContent = message;
                customModalButtons.innerHTML = '';
                const okButton = document.createElement('button');
                okButton.textContent = 'OK';
                okButton.className = 'btn-alert';
                okButton.onclick = () => {
                    customModalOverlay.classList.add('hidden');
                    resolve();
                };
                customModalButtons.appendChild(okButton);
                customModalOverlay.classList.remove('hidden');
            });
        },

        showCustomConfirm: (message, onConfirm, onCancel, title = 'Confirmação') => {
            if (!customModalOverlay) {
                if (confirm(`${title}: ${message}`)) {
                    onConfirm();
                } else if (onCancel) {
                    onCancel();
                }
                return;
            }

            customModalTitle.textContent = title;
            customModalMessage.textContent = message;
            customModalButtons.innerHTML = '';

            const confirmButton = document.createElement('button');
            confirmButton.textContent = 'Sim';
            confirmButton.className = 'btn-confirm';
            confirmButton.onclick = () => {
                customModalOverlay.classList.add('hidden');
                onConfirm();
            };

            const cancelButton = document.createElement('button');
            cancelButton.textContent = 'Não';
            cancelButton.className = 'btn-cancel';
            cancelButton.onclick = () => {
                customModalOverlay.classList.add('hidden');
                if (onCancel) onCancel();
            };

            customModalButtons.appendChild(confirmButton);
            customModalButtons.appendChild(cancelButton);
            customModalOverlay.classList.remove('hidden');
        },

        setValidationMessage: (inputElement, message, isValid) => {
            const formGroup = inputElement.closest('.form-group');
            if (!formGroup) return;

            const validationMessageSpan = formGroup.querySelector('.validation-message');
            if (validationMessageSpan) {
                validationMessageSpan.textContent = message;
                if (isValid) {
                    validationMessageSpan.classList.remove('active');
                    inputElement.classList.remove('invalid');
                } else {
                    validationMessageSpan.classList.add('active');
                    inputElement.classList.add('invalid');
                }
            }
        },

        clearAllValidationMessages: () => {
            document.querySelectorAll('.validation-message').forEach(span => {
                span.textContent = '';
                span.classList.remove('active');
            });
            document.querySelectorAll('input.invalid, select.invalid, textarea.invalid').forEach(input => {
                input.classList.remove('invalid');
            });
        },
        
        validateField: (inputElement, condition, errorMessage) => {
            if (!condition) {
                ui.setValidationMessage(inputElement, errorMessage, false);
                return false;
            } else {
                ui.setValidationMessage(inputElement, '', true);
                return true;
            }
        }
    };

    // --- 3. Modelo de Dados e Persistência (Com localStorage) ---
    let appData = {
        tournaments: [],
        transactions: [],
        goals: [], 
        journalEntries: [], 
        studyResources: [], 
        software: [], 
        sites: [ // Default sites
            "CoinPoker", "ChampionPoker", "888poker", "PokerStars.es", "VangPoker",
            "PokerStars", "GGPoker", "partypoker", "YaPoker", "WPT Global"
        ],
        initialBankrolls: {},
    };

    // Salva os dados no localStorage do navegador
    const saveData = () => {
        localStorage.setItem('pokerAppData', JSON.stringify(appData));
        console.log("Dados salvos:", appData);
    };

    // Carrega os dados do localStorage do navegador
    const loadData = () => {
        const storedData = localStorage.getItem('pokerAppData');
        if (storedData) {
            const loadedData = JSON.parse(storedData);
            appData.tournaments = loadedData.tournaments || [];
            appData.transactions = loadedData.transactions || [];
            appData.goals = loadedData.goals || []; 
            appData.journalEntries = loadedData.journalEntries || []; 
            appData.studyResources = loadedData.studyResources || []; 
            appData.software = loadedData.software || []; 
            
            const defaultSites = [
                "CoinPoker", "ChampionPoker", "888poker", "PokerStars.es", "VangPoker",
                "PokerStars", "GGPoker", "partypoker", "YaPoker", "WPT Global"
            ];
            // Garante que os sites padrão estejam sempre presentes, e adiciona os personalizados
            appData.sites = Array.from(new Set([...defaultSites, ...(loadedData.sites || [])])); 

            appData.initialBankrolls = loadedData.initialBankrolls || {};
        }
        console.log("Dados carregados:", appData);
    };

    // dataManager - Adaptações para usar a estrutura appData e saveData/loadData
    const dataManager = {
        appData: appData, // Referência direta para a variável appData global

        // Salvar/Atualizar Torneio
        saveTournament: async (tournament) => {
            const existingIndex = dataManager.appData.tournaments.findIndex(t => t.id === tournament.id);
            if (existingIndex > -1) {
                dataManager.appData.tournaments[existingIndex] = tournament;
            } else {
                dataManager.appData.tournaments.push(tournament);
            }
            saveData();
        },

        // Excluir Torneio
        deleteTournament: async (id) => {
            dataManager.appData.tournaments = dataManager.appData.tournaments.filter(t => t.id !== id);
            saveData();
        },

        // Salvar/Atualizar Transação
        saveTransaction: async (transaction) => {
            const existingIndex = dataManager.appData.transactions.findIndex(t => t.id === transaction.id);
            if (existingIndex > -1) {
                dataManager.appData.transactions[existingIndex] = transaction;
            } else {
                dataManager.appData.transactions.push(transaction);
            }
            saveData();
        },

        // Excluir Transação
        deleteTransaction: async (id) => {
            dataManager.appData.transactions = dataManager.appData.transactions.filter(t => t.id !== id);
            saveData();
        },

        // Salvar/Atualizar Meta
        saveGoal: async (goal) => {
            const existingIndex = dataManager.appData.goals.findIndex(g => g.id === goal.id);
            if (existingIndex > -1) {
                dataManager.appData.goals[existingIndex] = goal;
            } else {
                dataManager.appData.goals.push(goal);
            }
            saveData();
        },

        // Excluir Meta
        deleteGoal: async (id) => {
            dataManager.appData.goals = dataManager.appData.goals.filter(g => g.id !== id);
            saveData();
        },

        // Salvar/Atualizar Entrada do Diário
        saveJournalEntry: async (entry) => {
            const existingIndex = dataManager.appData.journalEntries.findIndex(e => e.id === entry.id);
            if (existingIndex > -1) {
                dataManager.appData.journalEntries[existingIndex] = entry;
            } else {
                dataManager.appData.journalEntries.push(entry);
            }
            saveData();
        },

        // Excluir Entrada do Diário
        deleteJournalEntry: async (id) => {
            dataManager.appData.journalEntries = dataManager.appData.journalEntries.filter(e => e.id !== id);
            saveData();
        },

        // Salvar/Atualizar Recurso de Estudo
        saveStudyResource: async (resource) => {
            const existingIndex = dataManager.appData.studyResources.findIndex(r => r.id === resource.id);
            if (existingIndex > -1) {
                dataManager.appData.studyResources[existingIndex] = resource;
            } else {
                dataManager.appData.studyResources.push(resource);
            }
            saveData();
        },

        // Excluir Recurso de Estudo
        deleteStudyResource: async (id) => {
            dataManager.appData.studyResources = dataManager.appData.studyResources.filter(r => r.id !== id);
            saveData();
        },

        // Salvar/Atualizar Software
        saveSoftware: async (software) => {
            const existingIndex = dataManager.appData.software.findIndex(s => s.id === software.id);
            if (existingIndex > -1) {
                dataManager.appData.software[existingIndex] = software;
            } else {
                dataManager.appData.software.push(software);
            }
            saveData();
        },

        // Excluir Software
        deleteSoftware: async (id) => {
            dataManager.appData.software = dataManager.appData.software.filter(s => s.id !== id);
            saveData();
        },

        // Adicionar Site
        addSite: async (siteName) => {
            if (!dataManager.appData.sites.includes(siteName)) {
                dataManager.appData.sites.push(siteName);
                // Inicializa o bankroll inicial para a nova sala como 0
                dataManager.appData.initialBankrolls[siteName] = 0;
                saveData();
            }
        },

        // Remover Site
        removeSite: async (siteName) => {
            dataManager.appData.sites = dataManager.appData.sites.filter(site => site !== siteName);
            delete dataManager.appData.initialBankrolls[siteName]; // Remove o bankroll inicial associado
            saveData();
        },

        // Definir Bankroll Inicial
        setInitialBankroll: async (siteName, amount) => {
            dataManager.appData.initialBankrolls[siteName] = amount;
            saveData();
        },

        // Importar dados
        importData: (jsonData) => {
            try {
                const parsedData = JSON.parse(jsonData);

                // Basic schema validation for main arrays
                const expectedArrays = ['tournaments', 'transactions', 'goals', 'journalEntries', 'studyResources', 'software', 'sites']; 
                for (const key of expectedArrays) {
                    if (parsedData[key] && !Array.isArray(parsedData[key])) {
                        throw new Error(`Dados inválidos para ${key}: esperado um array.`);
                    }
                }
                if (parsedData.initialBankrolls && typeof parsedData.initialBankrolls !== 'object') {
                    throw new Error(`Dados inválidos para initialBankrolls: esperado um objeto.`);
                }

                // Assign data, ensuring to only load expected fields
                appData.tournaments = parsedData.tournaments || [];
                appData.transactions = parsedData.transactions || [];
                appData.goals = parsedData.goals || []; 
                appData.journalEntries = parsedData.journalEntries || []; 
                appData.studyResources = parsedData.studyResources || []; 
                appData.software = parsedData.software || []; 

                const defaultSites = [
                    "CoinPoker", "ChampionPoker", "888poker", "PokerStars.es", "VangPoker",
                    "PokerStars", "GGPoker", "partypoker", "YaPoker", "WPT Global"
                ];
                appData.sites = Array.from(new Set([...defaultSites, ...(parsedData.sites || [])])); 

                appData.initialBankrolls = parsedData.initialBankrolls || {};
                
                saveData();
                return true;
            } catch (error) {
                console.error("Erro ao importar dados:", error);
                return false;
            }
        },

        // Métodos de Cálculo
        calculateBankroll: () => {
            let initialTotalBankroll = Object.values(dataManager.appData.initialBankrolls).reduce((sum, amount) => sum + amount, 0);

            let totalDeposits = dataManager.appData.transactions
                .filter(t => t.type === 'Depósito')
                .reduce((sum, t) => sum + t.amount, 0);

            let totalWithdrawals = dataManager.appData.transactions
                .filter(t => t.type === 'Saque')
                .reduce((sum, t) => sum + t.amount, 0);

            let totalBuyins = dataManager.appData.tournaments
                .reduce((sum, t) => sum + (t.buyin * (t.reentries + 1)), 0);

            let totalPayouts = dataManager.appData.tournaments
                .reduce((sum, t) => sum + t.payout, 0);

            let totalProfitFromTournaments = totalPayouts - totalBuyins;
            let totalNetTransactions = totalDeposits - totalWithdrawals;

            // Software costs are still considered part of overall bankroll impact
            let totalSoftwareCost = dataManager.appData.software.reduce((sum, s) => sum + s.cost, 0);


            return initialTotalBankroll + totalProfitFromTournaments + totalNetTransactions - totalSoftwareCost;
        },

        calculateDashboardStats: () => {
            let totalBuyins = dataManager.appData.tournaments
                .reduce((sum, t) => sum + (t.buyin * (t.reentries + 1)), 0);
            let totalPayouts = dataManager.appData.tournaments
                .reduce((sum, t) => sum + t.payout, 0);
            let totalProfitTournaments = totalPayouts - totalBuyins;

            let totalDeposits = dataManager.appData.transactions
                .filter(t => t.type === 'Depósito')
                .reduce((sum, t) => sum + t.amount, 0);
            let totalWithdrawals = dataManager.appData.transactions
                .filter(t => t.type === 'Saque')
                .reduce((sum, t) => sum + t.amount, 0);
            let totalNetTransactions = totalDeposits - totalWithdrawals;

            let totalSoftwareCost = dataManager.appData.software.reduce((sum, s) => sum + s.cost, 0);

            let initialTotalBankroll = Object.values(dataManager.appData.initialBankrolls).reduce((sum, amount) => sum + amount, 0);
            
            let currentTotalBankroll = initialTotalBankroll + totalProfitTournaments + totalNetTransactions - totalSoftwareCost;
            let totalProfitOverall = totalProfitTournaments - totalSoftwareCost; 

            let roi = totalBuyins > 0 ? ((totalProfitTournaments / totalBuyins) * 100).toFixed(2) : 0;
            
            return {
                currentTotalBankroll,
                totalProfit: totalProfitOverall, 
                tournamentsCount: dataManager.appData.tournaments.length,
                roi
            };
        }
    };
    
    // --- 4. Funções para Gerenciar Períodos de Data ---
    const dateRangeManager = {
        getDatesForRange: (range) => {
            const today = new Date();
            let startDate = null;
            let endDate = null;

            switch (range) {
                case 'last7days':
                    startDate = new Date(today);
                    startDate.setDate(today.getDate() - 7);
                    endDate = today;
                    break;
                case 'currentMonth':
                    startDate = new Date(today.getFullYear(), today.getMonth(), 1);
                    endDate = today;
                    break;
                case 'lastMonth':
                    startDate = new Date(today.getFullYear(), today.getMonth() - 1, 1);
                    endDate = new Date(today.getFullYear(), today.getMonth(), 0);
                    break;
                case 'currentYear':
                    startDate = new Date(today.getFullYear(), 0, 1);
                    endDate = today;
                    break;
                case 'lastYear':
                    startDate = new Date(today.getFullYear() - 1, 0, 1);
                    endDate = new Date(today.getFullYear() - 1, 11, 31);
                    break;
                case '': // All time
                case 'custom':
                    return { startDate: null, endDate: null }; // Will be handled by custom inputs
            }
            // Format dates to YYYY-MM-DD
            return {
                startDate: startDate ? startDate.toISOString().split('T')[0] : null,
                endDate: endDate ? endDate.toISOString().split('T')[0] : null
            };
        },
        setupDateRangeFilters: () => {
            // Tournament Filters
            if (tournamentFilterDateRange) {
                tournamentFilterDateRange.addEventListener('change', () => {
                    if (tournamentFilterDateRange.value === 'custom') {
                        tournamentCustomDateFilters.style.display = 'flex';
                    } else {
                        tournamentCustomDateFilters.style.display = 'none';
                        const dates = dateRangeManager.getDatesForRange(tournamentFilterDateRange.value);
                        tournamentFilterStartDate.value = dates.startDate || '';
                        tournamentFilterEndDate.value = dates.endDate || '';
                    }
                    render.renderAllViews();
                });
            }

            // Transaction Filters
            if (transactionFilterDateRange) {
                transactionFilterDateRange.addEventListener('change', () => {
                    if (transactionFilterDateRange.value === 'custom') {
                        transactionCustomDateFilters.style.display = 'flex';
                    } else {
                        transactionCustomDateFilters.style.display = 'none';
                        const dates = dateRangeManager.getDatesForRange(transactionFilterDateRange.value);
                        transactionFilterStartDate.value = dates.startDate || '';
                        transactionFilterEndDate.value = dates.endDate || '';
                    }
                    render.renderAllViews();
                });
            }
        }
    };


    // --- 5. Lógica de Navegação e Renderização de Views ---
    const viewManager = {
        showView: async (viewId) => {
            ui.clearAllValidationMessages();

            document.querySelectorAll('.main-content .view').forEach(view => {
                view.classList.add('hidden');
                view.classList.remove('active');
            });

            document.querySelectorAll('.sidebar nav ul li a').forEach(link => {
                link.classList.remove('active');
            });

            const viewToShow = document.getElementById(`${viewId}-view`);
            if (viewToShow) {
                viewToShow.classList.remove('hidden');
                viewToShow.classList.add('active');
            }

            const navLinkToActivate = document.getElementById(`nav-${viewId}`);
            if (navLinkToActivate) {
                navLinkToActivate.classList.add('active');
                appTitle.textContent = navLinkToActivate.textContent;
            }

            render.renderAllViews();
        },

        setupNavigation: () => {
            const navLinks = document.querySelectorAll('.sidebar nav ul li a');
            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault(); // Previne o comportamento padrão do link
                    const viewId = e.target.id.replace('nav-', ''); // Obtém o ID da view a partir do ID do link
                    viewManager.showView(viewId); // Chama a função centralizada para exibir a view
                });
            });
        }
    };

    // --- 6. Funções de Renderização Específicas ---
    const render = {
        renderDashboard: () => {
            const stats = dataManager.calculateDashboardStats();
            if (document.getElementById('dashboard-total-bankroll')) {
                document.getElementById('dashboard-total-bankroll').textContent = `R$ ${stats.currentTotalBankroll.toFixed(2)}`;
                document.getElementById('dashboard-total-bankroll').parentElement.classList.toggle('positive', stats.currentTotalBankroll >= 0);
                document.getElementById('dashboard-total-bankroll').parentElement.classList.toggle('negative', stats.currentTotalBankroll < 0);
            }
            if (document.getElementById('dashboard-total-profit')) {
                document.getElementById('dashboard-total-profit').textContent = `R$ ${stats.totalProfit.toFixed(2)}`;
                document.getElementById('dashboard-total-profit').parentElement.classList.toggle('positive', stats.totalProfit >= 0);
                document.getElementById('dashboard-total-profit').parentElement.classList.toggle('negative', stats.totalProfit < 0);
            }
            if (document.getElementById('dashboard-tournaments-count')) {
                document.getElementById('dashboard-tournaments-count').textContent = stats.tournamentsCount;
            }
            if (document.getElementById('dashboard-roi')) {
                document.getElementById('dashboard-roi').textContent = `${stats.roi}%`;
            }
            const userIdDisplay = document.getElementById('user-id-display');
            if (userIdDisplay) {
                userIdDisplay.textContent = `Offline (localStorage)`;
            }
        },

        renderTournamentsTable: () => {
            const tournamentList = document.getElementById('tournament-list');
            if (!tournamentList) return;
            tournamentList.innerHTML = ''; 
            
            let filteredTournaments = [...dataManager.appData.tournaments];

            // Aplica filtros
            const { startDate: filterStartDate, endDate: filterEndDate } = filterManager.getDatesForFilter('tournament'); 
            if (filterStartDate) {
                filteredTournaments = filteredTournaments.filter(t => new Date(t.date) >= new Date(filterStartDate));
            }
            if (filterEndDate) {
                filteredTournaments = filteredTournaments.filter(t => new Date(t.date) <= new Date(filterEndDate));
            }
            if (tournamentFilterSite && tournamentFilterSite.value) {
                filteredTournaments = filteredTournaments.filter(t => t.site === tournamentFilterSite.value);
            }

            // Mensagem de "Nenhum dado"
            if (filteredTournaments.length === 0) {
                tournamentList.innerHTML = '<tr><td colspan="7" class="text-center">Nenhum torneio encontrado com os filtros aplicados.</td></tr>'; // Adjust colspan
                if (tournamentTotalBuyinFiltered) tournamentTotalBuyinFiltered.textContent = 'R$ 0,00';
                if (tournamentTotalPayoutFiltered) tournamentTotalPayoutFiltered.textContent = 'R$ 0,00';
                if (tournamentTotalProfitFiltered) tournamentTotalProfitFiltered.textContent = 'R$ 0,00';
                return;
            }

            // Aplica ordenação
            if (currentTournamentSortColumn) {
                filteredTournaments.sort((a, b) => {
                    let valA = a[currentTournamentSortColumn];
                    let valB = b[currentTournamentSortColumn];

                    if (currentTournamentSortColumn === 'date') {
                        valA = new Date(valA);
                        valB = new Date(valB);
                    } else if (['buyin', 'reentries', 'payout'].includes(currentTournamentSortColumn)) {
                        valA = parseFloat(valA);
                        valB = parseFloat(valB);
                    } else if (currentTournamentSortColumn === 'buyinTotal') { // Tratamento especial para coluna calculada
                        valA = a.buyin * (a.reentries + 1);
                        valB = b.buyin * (b.reentries + 1);
                    } else if (currentTournamentSortColumn === 'profit') { // Tratamento especial para coluna calculada
                        valA = a.payout - (a.buyin * (a.reentries + 1));
                        valB = b.payout - (b.buyin * (b.reentries + 1));
                    }
                    

                    if (valA < valB) {
                        return currentTournamentSortDirection === 'asc' ? -1 : 1;
                    }
                    if (valA > valB) {
                        return currentTournamentSortDirection === 'asc' ? 1 : -1;
                    }
                    return 0;
                });
            } else {
                // Ordenação padrão por data se nenhuma coluna for selecionada
                filteredTournaments.sort((a, b) => new Date(b.date) - new Date(a.date));
            }

            let totalBuyinFiltered = 0; 
            let totalPayoutFiltered = 0; 
            let totalProfitFiltered = 0; 

            filteredTournaments.forEach((t) => {
                const buyinTotal = t.buyin * (t.reentries + 1);
                const profit = t.payout - buyinTotal;

                totalBuyinFiltered += buyinTotal; 
                totalPayoutFiltered += t.payout; 
                totalProfitFiltered += profit; 

                const row = document.createElement('tr');
                const profitClass = profit >= 0 ? 'positive' : 'negative'; 
                row.innerHTML = `
                    <td>${t.date}</td>
                    <td>${t.site}</td>
                    <td>${t.tournamentName}</td>
                    <td>R$ ${buyinTotal.toFixed(2)}</td>
                    <td>R$ ${t.payout.toFixed(2)}</td>
                    <td class="${profitClass}">R$ ${profit.toFixed(2)}</td>
                    <td>
                        <button class="edit-btn" data-type="tournament" data-id="${t.id}">✏️</button>
                        <button class="delete-btn" data-type="tournament" data-id="${t.id}">&times;</button>
                    </td>
                `;
                tournamentList.appendChild(row);
            });

            // Update totals footer
            if (tournamentTotalBuyinFiltered) tournamentTotalBuyinFiltered.textContent = `R$ ${totalBuyinFiltered.toFixed(2)}`;
            if (tournamentTotalPayoutFiltered) tournamentTotalPayoutFiltered.textContent = `R$ ${totalPayoutFiltered.toFixed(2)}`;
            if (tournamentTotalProfitFiltered) tournamentTotalProfitFiltered.textContent = `R$ ${totalProfitFiltered.toFixed(2)}`;

            
            // Adiciona listener genérico de eventos para botões de exclusão e edição
            tournamentList.removeEventListener('click', handleTournamentTableClick); 
            tournamentList.addEventListener('click', handleTournamentTableClick);

            function handleTournamentTableClick(e) {
                const target = e.target;
                const id = target.getAttribute('data-id');
                const type = target.getAttribute('data-type');

                if (type === 'tournament') {
                    if (target.classList.contains('delete-btn')) {
                        const targetTournament = dataManager.appData.tournaments.find(t => t.id === id);
                        if (!targetTournament) return;

                        ui.showCustomConfirm(
                            `Tem certeza que deseja remover o torneio "${targetTournament.tournamentName}"?`,
                            async () => {
                                await dataManager.deleteTournament(id);
                                ui.showCustomAlert('Torneio removido com sucesso!', 'Removido');
                                render.renderAllViews();
                            },
                            () => {},
                            'Confirmar Exclusão'
                        );
                    } else if (target.classList.contains('edit-btn')) {
                        tournamentForm.loadTournamentForEdit(id);
                    }
                }
            }

            // Adiciona listeners de eventos de ordenação aos cabeçalhos da tabela
            document.querySelectorAll('#tournaments-view .data-table th').forEach(header => {
                header.removeEventListener('click', handleTournamentSortClick); 
                header.addEventListener('click', handleTournamentSortClick);
            });

            function handleTournamentSortClick(e) {
                const header = e.currentTarget; 
                const column = header.dataset.column;
                if (column) {
                    document.querySelectorAll('#tournaments-view .data-table th').forEach(th => {
                        if (th !== header) {
                            th.setAttribute('aria-sort', 'none');
                        }
                    });

                    if (currentTournamentSortColumn === column) {
                        currentTournamentSortDirection = currentTournamentSortDirection === 'asc' ? 'desc' : 'asc';
                    } else {
                        currentTournamentSortColumn = column;
                        currentTournamentSortDirection = 'asc'; 
                    }
                    header.setAttribute('aria-sort', currentTournamentSortDirection); 
                    render.renderAllViews();
                }
            }
        },

        renderTransactionsTable: () => {
            const transactionList = document.getElementById('transaction-list');
            if (!transactionList) return;
            transactionList.innerHTML = ''; 
            
            let filteredTransactions = [...dataManager.appData.transactions];

            // Aplica filtros
            const { startDate: filterStartDate, endDate: filterEndDate } = filterManager.getDatesForFilter('transaction'); 
            if (filterStartDate) {
                filteredTransactions = filteredTransactions.filter(t => new Date(t.date) >= new Date(filterStartDate));
            }
            if (filterEndDate) {
                filteredTransactions = filteredTransactions.filter(t => new Date(t.date) <= new Date(filterEndDate));
            }
            if (transactionFilterSite && transactionFilterSite.value) {
                filteredTransactions = filteredTransactions.filter(t => t.site === transactionFilterSite.value);
            }
            if (transactionFilterType && transactionFilterType.value) {
                filteredTransactions = filteredTransactions.filter(t => t.type === transactionFilterType.value);
            }

            // Mensagem de "Nenhum dado"
            if (filteredTransactions.length === 0) {
                transactionList.innerHTML = '<tr><td colspan="5" class="text-center">Nenhuma transação encontrada com os filtros aplicados.</td></tr>';
                if (transactionTotalAmountFiltered) transactionTotalAmountFiltered.textContent = 'R$ 0,00';
                return;
            }

            filteredTransactions.sort((a, b) => new Date(b.date) - new Date(a.date));

            let totalAmountFiltered = 0; 

            filteredTransactions.forEach((t) => {
                totalAmountFiltered += (t.type === 'Depósito' ? t.amount : -t.amount); 
                const row = document.createElement('tr');
                const valueClass = t.type === 'Depósito' ? 'positive' : 'negative'; 
                row.innerHTML = `
                    <td>${t.date}</td>
                    <td>${t.site}</td>
                    <td class="${valueClass}">${t.type}</td>
                    <td>R$ ${t.amount.toFixed(2)}</td>
                    <td>
                        <button class="edit-btn" data-type="transaction" data-id="${t.id}">✏️</button>
                        <button class="delete-btn" data-type="transaction" data-id="${t.id}">&times;</button>
                    </td>
                `;
                transactionList.appendChild(row);
            });

            // Update totals footer
            if (transactionTotalAmountFiltered) transactionTotalAmountFiltered.textContent = `R$ ${totalAmountFiltered.toFixed(2)}`;

            // Adiciona listener genérico de eventos para botões de exclusão e edição
            transactionList.removeEventListener('click', handleTransactionTableClick); 
            transactionList.addEventListener('click', handleTransactionTableClick);

            function handleTransactionTableClick(e) {
                const target = e.target;
                const id = target.getAttribute('data-id');
                const type = target.getAttribute('data-type');

                if (type === 'transaction') {
                    if (target.classList.contains('delete-btn')) {
                        const targetTransaction = dataManager.appData.transactions.find(t => t.id === id);
                        if (!targetTransaction) return;

                        ui.showCustomConfirm(
                            `Tem certeza que deseja remover esta transação de ${targetTransaction.type} de R$ ${targetTransaction.amount.toFixed(2)}?`,
                            async () => {
                                await dataManager.deleteTransaction(id);
                                ui.showCustomAlert('Transação removida com sucesso!', 'Removido');
                                render.renderAllViews();
                            },
                            () => {},
                            'Confirmar Exclusão'
                        );
                    } else if (target.classList.contains('edit-btn')) {
                        transactionForm.loadTransactionForEdit(id);
                    }
                }
            }
        },

        renderGoalsTable: () => { 
            const goalsList = document.getElementById('goals-list');
            if (!goalsList) return;
            goalsList.innerHTML = '';

            const sortedGoals = [...dataManager.appData.goals].sort((a, b) => {
                const dateA = a.dueDate ? new Date(a.dueDate) : new Date(8640000000000000); 
                const dateB = b.dueDate ? new Date(b.dueDate) : new Date(8640000000000000);
                return dateA - dateB;
            });

            if (sortedGoals.length === 0) {
                goalsList.innerHTML = '<tr><td colspan="5" class="text-center">Nenhuma meta definida ainda.</td></tr>';
                return;
            }

            const currentBankroll = dataManager.calculateBankroll(); 

            sortedGoals.forEach(g => {
                const row = document.createElement('tr');
                let statusText = 'Em Andamento';
                let statusClass = '';
                let progressPercentage = 0;
                let progressText = '';

                if (g.targetAmount !== null && g.targetAmount !== undefined) {
                    if (currentBankroll >= g.targetAmount) {
                        statusText = 'Concluída';
                        statusClass = 'positive';
                        progressPercentage = 100;
                        progressText = `R$ ${g.targetAmount.toFixed(2)} atingido!`;
                    } else {
                        progressPercentage = (currentBankroll / g.targetAmount) * 100;
                        if (progressPercentage < 0) progressPercentage = 0; 
                        if (progressPercentage > 100) progressPercentage = 100; 
                        progressText = `R$ ${currentBankroll.toFixed(2)} / R$ ${g.targetAmount.toFixed(2)}`;
                    }
                } else {
                    if (g.dueDate && new Date(g.dueDate) < new Date()) {
                         statusText = 'Vencida';
                         statusClass = 'negative';
                         progressText = 'Data limite atingida.';
                    } else {
                        statusText = 'Em Andamento';
                        statusClass = '';
                        progressText = 'Não aplicável (meta não monetária).';
                    }
                }

                if (g.dueDate && new Date(g.dueDate) < new Date() && statusText !== 'Concluída') {
                    statusText = 'Atrasada';
                    statusClass = 'negative';
                }


                row.innerHTML = `
                    <td>
                        ${g.description}
                        ${g.targetAmount !== null && g.targetAmount !== undefined ? `
                            <div class="progress-container">
                                <div class="progress-bar" style="width: ${progressPercentage.toFixed(0)}%;"></div>
                            </div>
                            <div class="progress-text">${progressText} (${progressPercentage.toFixed(0)}%)</div>
                        ` : ''}
                    </td>
                    <td>${g.targetAmount ? `R$ ${g.targetAmount.toFixed(2)}` : 'N/A'}</td>
                    <td>${g.dueDate || 'N/A'}</td>
                    <td class="${statusClass}">${statusText}</td>
                    <td>
                        <button class="edit-btn" data-type="goal" data-id="${g.id}">✏️</button>
                        <button class="delete-btn" data-type="goal" data-id="${g.id}">&times;</button>
                    </td>
                `;
                goalsList.appendChild(row);
            });

            goalsList.removeEventListener('click', handleGoalTableClick);
            goalsList.addEventListener('click', handleGoalTableClick);

            function handleGoalTableClick(e) {
                const target = e.target;
                const id = target.getAttribute('data-id');
                const type = target.getAttribute('data-type');

                if (type === 'goal') {
                    if (target.classList.contains('delete-btn')) {
                        const targetGoal = dataManager.appData.goals.find(g => g.id === id);
                        if (!targetGoal) return;

                        ui.showCustomConfirm(
                            `Tem certeza que deseja remover a meta "${targetGoal.description}"?`,
                            async () => {
                                await dataManager.deleteGoal(id);
                                ui.showCustomAlert('Meta removida com sucesso!', 'Removido');
                                render.renderAllViews();
                            },
                            () => {},
                            'Confirmar Exclusão'
                        );
                    } else if (target.classList.contains('edit-btn')) {
                        goalManager.loadGoalForEdit(id);
                    }
                }
            }
        },

        renderJournalEntries: () => { 
            if (!journalEntriesListDiv) return;
            journalEntriesListDiv.innerHTML = '';

            const sortedEntries = [...dataManager.appData.journalEntries].sort((a, b) => new Date(b.date) - new Date(a.date));

            if (sortedEntries.length === 0) {
                journalEntriesListDiv.innerHTML = '<p class="text-center">Nenhuma entrada no diário ainda. Comece a registrar seus pensamentos!</p>';
                return;
            }

            sortedEntries.forEach(entry => {
                const card = document.createElement('div');
                card.className = 'card';
                card.style.marginBottom = '10px';
                card.innerHTML = `
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <h4 style="margin: 0; color: var(--accent-color);">${entry.date}</h4>
                        <div>
                            <button class="edit-btn" data-type="journal" data-id="${entry.id}">✏️</button>
                            <button class="delete-btn" data-type="journal" data-id="${entry.id}">&times;</button>
                        </div>
                    </div>
                    <p style="white-space: pre-wrap; margin-top: 10px; color: var(--text-color-light);">${entry.notes}</p>
                `;
                journalEntriesListDiv.appendChild(card);
            });

            journalEntriesListDiv.removeEventListener('click', handleJournalEntryClick);
            journalEntriesListDiv.addEventListener('click', handleJournalEntryClick);

            function handleJournalEntryClick(e) {
                const target = e.target;
                const id = target.getAttribute('data-id');
                const type = target.getAttribute('data-type');

                if (type === 'journal') {
                    if (target.classList.contains('delete-btn')) {
                        const targetEntry = dataManager.appData.journalEntries.find(e => e.id === id);
                        if (!targetEntry) return;

                        ui.showCustomConfirm(
                            `Tem certeza que deseja remover a entrada do diário de ${targetEntry.date}?`,
                            async () => {
                                await dataManager.deleteJournalEntry(id);
                                ui.showCustomAlert('Entrada do diário removida com sucesso!', 'Removido');
                                render.renderAllViews();
                            },
                            () => {},
                            'Confirmar Exclusão'
                        );
                    } else if (target.classList.contains('edit-btn')) {
                        journalManager.loadJournalEntryForEdit(id);
                    }
                }
            }
        },

        renderStudyResources: () => { 
            const studyResourcesList = document.getElementById('study-resources-list');
            if (!studyResourcesList) return;
            studyResourcesList.innerHTML = '';

            const sortedResources = [...dataManager.appData.studyResources].sort((a, b) => {
                const dateA = a.completionDate ? new Date(a.completionDate) : new Date(0); 
                const dateB = b.completionDate ? new Date(b.completionDate) : new Date(0);
                return dateB - dateA; 
            });

            if (sortedResources.length === 0) {
                studyResourcesList.innerHTML = '<tr><td colspan="5" class="text-center">Nenhum recurso de estudo adicionado ainda.</td></tr>';
                return;
            }

            sortedResources.forEach(res => {
                const row = document.createElement('tr');
                const linkHtml = res.link ? `<a href="${res.link}" target="_blank" style="color: var(--accent-color); text-decoration: underline;">Link</a>` : 'N/A';
                const completionDate = res.completionDate || 'Não Concluído';
                row.innerHTML = `
                    <td>${res.title}</td>
                    <td>${res.type}</td>
                    <td>${res.author || 'N/A'}</td>
                    <td>${completionDate}</td>
                    <td>
                        <button class="edit-btn" data-type="study" data-id="${res.id}">✏️</button>
                        <button class="delete-btn" data-type="study" data-id="${res.id}">&times;</button>
                    </td>
                `;
                studyResourcesList.appendChild(row);
            });

            studyResourcesList.removeEventListener('click', handleStudyResourceClick);
            studyResourcesList.addEventListener('click', handleStudyResourceClick);

            function handleStudyResourceClick(e) {
                const target = e.target;
                const id = target.getAttribute('data-id');
                const type = target.getAttribute('data-type');

                if (type === 'study') {
                    if (target.classList.contains('delete-btn')) {
                        const targetResource = dataManager.appData.studyResources.find(r => r.id === id);
                        if (!targetResource) return;

                        ui.showCustomConfirm(
                            `Tem certeza que deseja remover o recurso de estudo "${targetResource.title}"?`,
                            async () => {
                                await dataManager.deleteStudyResource(id);
                                ui.showCustomAlert('Recurso removido com sucesso!', 'Removido');
                                render.renderAllViews();
                            },
                            () => {},
                            'Confirmar Exclusão'
                        );
                    } else if (target.classList.contains('edit-btn')) {
                        studyManager.loadStudyResourceForEdit(id);
                    }
                }
            }
        },

        renderSoftwareList: () => { 
            const softwareList = document.getElementById('software-list');
            if (!softwareList) return;
            softwareList.innerHTML = '';

            const sortedSoftware = [...dataManager.appData.software].sort((a, b) => a.name.localeCompare(b.name));

            if (sortedSoftware.length === 0) {
                softwareList.innerHTML = '<tr><td colspan="5" class="text-center">Nenhuma ferramenta adicionada ainda.</td></tr>';
                return;
            }

            sortedSoftware.forEach(s => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${s.name}</td>
                    <td>R$ ${s.cost.toFixed(2)}</td>
                    <td>${s.purchaseDate || 'N/A'}</td>
                    <td>${s.expirationDate || 'N/A'}</td>
                    <td>
                        <button class="edit-btn" data-type="software" data-id="${s.id}">✏️</button>
                        <button class="delete-btn" data-type="software" data-id="${s.id}">&times;</button>
                    </td>
                `;
                softwareList.appendChild(row);
            });

            softwareList.removeEventListener('click', handleSoftwareClick);
            softwareList.addEventListener('click', handleSoftwareClick);

            function handleSoftwareClick(e) {
                const target = e.target;
                const id = target.getAttribute('data-id');
                const type = target.getAttribute('data-type');

                if (type === 'software') {
                    if (target.classList.contains('delete-btn')) {
                        const targetSoftware = dataManager.appData.software.find(s => s.id === id);
                        if (!targetSoftware) return;

                        ui.showCustomConfirm(
                            `Tem certeza que deseja remover a ferramenta "${targetSoftware.name}"?`,
                            async () => {
                                await dataManager.deleteSoftware(id);
                                ui.showCustomAlert('Ferramenta removida com sucesso!', 'Removido');
                                render.renderAllViews();
                            },
                            () => {},
                            'Confirmar Exclusão'
                        );
                    } else if (target.classList.contains('edit-btn')) {
                        softwareManager.loadSoftwareForEdit(id);
                    }
                }
            }
        },

        renderReports: () => {
            let totalBuyins = dataManager.appData.tournaments.reduce((sum, t) => sum + (t.buyin * (t.reentries + 1)), 0);
            let totalPayouts = dataManager.appData.tournaments.reduce((sum, t) => sum + t.payout, 0);
            let totalProfitTournaments = totalPayouts - totalBuyins;
            
            let totalSoftwareCost = dataManager.appData.software.reduce((sum, s) => sum + s.cost, 0); 

            let totalProfitOverall = totalProfitTournaments - totalSoftwareCost; 
            let roi = totalBuyins > 0 ? ((totalProfitTournaments / totalBuyins) * 100).toFixed(2) : 0; 

            if (document.getElementById('report-profit')) {
                document.getElementById('report-profit').textContent = `R$ ${totalProfitOverall.toFixed(2)}`;
            }
            if (document.getElementById('report-buyins')) {
                document.getElementById('report-buyins').textContent = `R$ ${totalBuyins.toFixed(2)}`;
            }
            if (document.getElementById('report-payouts')) {
                document.getElementById('report-payouts').textContent = `R$ ${totalPayouts.toFixed(2)}`;
            }
            if (document.getElementById('report-roi')) {
                document.getElementById('report-roi').textContent = `${roi}%`;
            }

            const siteSummary = dataManager.appData.tournaments.reduce((acc, t) => {
                const totalBuyin = t.buyin * (t.reentries + 1);
                const profit = t.payout - totalBuyin;
                acc[t.site] = (acc[t.site] || 0) + profit;
                return acc;
            }, {});

            const reportSiteList = document.getElementById('report-site-list');
            if (!reportSiteList) return;
            reportSiteList.innerHTML = '';
            for (const site in siteSummary) {
                const profit = siteSummary[site];
                const listItem = document.createElement('li');
                listItem.textContent = `${site}: R$ ${profit.toFixed(2)}`;
                reportSiteList.appendChild(listItem);
            }
        },
        
        renderExportData: () => {
            const exportDataTextArea = document.getElementById('export-data');
            if (exportDataTextArea) { 
                exportDataTextArea.value = JSON.stringify(dataManager.appData, null, 2);
            }

            const exportTournamentsCSVBtn = document.getElementById('export-tournaments-csv-btn');
            const exportTransactionsCSVBtn = document.getElementById('export-transactions-csv-btn');
            const importDataBtn = document.getElementById('import-data-btn'); 

            if (exportTournamentsCSVBtn) {
                exportTournamentsCSVBtn.removeEventListener('click', exportCSV.exportTournamentsToCSV);
                exportTournamentsCSVBtn.addEventListener('click', exportCSV.exportTournamentsToCSV);
            }
            if (exportTransactionsCSVBtn) {
                exportTransactionsCSVBtn.removeEventListener('click', exportCSV.exportTransactionsToCSV);
                exportTransactionsCSVBtn.addEventListener('click', exportCSV.exportTransactionsToCSV);
            }
            if (importDataBtn) { 
                importDataBtn.removeEventListener('click', importManager.importJsonData);
                importDataBtn.addEventListener('click', importManager.importJsonData);
            }
        },

        renderSiteOptions: () => {
            const tournamentSiteSelect = document.getElementById('tournament-site');
            const transactionSiteSelectEl = document.getElementById('transaction-site');
            const initialBankrollSiteSelectEl = document.getElementById('initial-bankroll-site-select');
            const tournamentFilterSiteEl = document.getElementById('tournament-filter-site');
            const transactionFilterSiteEl = document.getElementById('transaction-filter-site');

            const selectElements = [
                tournamentSiteSelect, 
                transactionSiteSelectEl, 
                initialBankrollSiteSelectEl, 
                tournamentFilterSiteEl,
                transactionFilterSiteEl
            ].filter(Boolean); // Filter out any null elements if they don't exist in HTML

            selectElements.forEach(selectEl => {
                selectEl.innerHTML = '';

                const defaultOption = document.createElement('option');
                defaultOption.value = "";
                defaultOption.textContent = "Selecione o site";
                defaultOption.disabled = true;
                defaultOption.selected = true;
                selectEl.appendChild(defaultOption.cloneNode(true));
            });
            
            // Adiciona opção "Todos os Sites" para os filtros
            if (tournamentFilterSiteEl) {
                const allOption = document.createElement('option');
                allOption.value = "";
                allOption.textContent = "Todos os Sites";
                tournamentFilterSiteEl.appendChild(allOption);
            }
            if (transactionFilterSiteEl) { 
                const allOption = document.createElement('option');
                allOption.value = "";
                allOption.textContent = "Todos os Sites";
                transactionFilterSiteEl.appendChild(allOption);
            }

            const sortedSites = [...dataManager.appData.sites].sort(); 
            sortedSites.forEach(site => {
                selectElements.forEach(selectEl => {
                    if (selectEl) {
                        const option = document.createElement('option');
                        option.value = site;
                        option.textContent = site;
                        selectEl.appendChild(option);
                    }
                });
            });

            if (initialBankrollSiteSelectEl) {
                initialBankrollSiteSelectEl.removeEventListener('change', manageBankrollForm.updateInitialBankrollAmountInput);
                initialBankrollSiteSelectEl.addEventListener('change', manageBankrollForm.updateInitialBankrollAmountInput);
            }

            // Setup listeners for date range filters (only once on init)
            // Listeners for custom date inputs should trigger render.renderAllViews
            if (tournamentFilterStartDate) tournamentFilterStartDate.addEventListener('change', render.renderAllViews);
            if (tournamentFilterEndDate) tournamentFilterEndDate.addEventListener('change', render.renderAllViews);
            if (transactionFilterStartDate) transactionFilterStartDate.addEventListener('change', render.renderAllViews);
            if (transactionFilterEndDate) transactionFilterEndDate.addEventListener('change', render.renderAllViews);

            if (applyTournamentFilterBtn) {
                applyTournamentFilterBtn.removeEventListener('click', render.renderAllViews);
                applyTournamentFilterBtn.addEventListener('click', render.renderAllViews);
            }
            // Date range select itself triggers render.renderAllViews through dateRangeManager.setupDateRangeFilters
            if (tournamentFilterSite) {
                tournamentFilterSite.removeEventListener('change', render.renderAllViews);
                tournamentFilterSite.addEventListener('change', render.renderAllViews);
            }
            if (clearTournamentFiltersBtn) {
                clearTournamentFiltersBtn.removeEventListener('click', filterManager.clearTournamentFilters);
                clearTournamentFiltersBtn.addEventListener('click', filterManager.clearTournamentFilters);
            }

            // Listeners para filtros de transação 
            if (applyTransactionFilterBtn) {
                applyTransactionFilterBtn.removeEventListener('click', render.renderAllViews);
                applyTransactionFilterBtn.addEventListener('click', render.renderAllViews);
            }
            // Date range select itself triggers render.renderAllViews
            if (transactionFilterSite) {
                transactionFilterSite.removeEventListener('change', render.renderAllViews);
                transactionFilterSite.addEventListener('change', render.renderAllViews);
            }
            if (transactionFilterType) {
                transactionFilterType.removeEventListener('change', render.renderAllViews);
                transactionFilterType.addEventListener('change', render.renderAllViews);
            }
            if (clearTransactionFiltersBtn) { 
                clearTransactionFiltersBtn.removeEventListener('click', filterManager.clearTransactionFilters);
                clearTransactionFiltersBtn.addEventListener('click', filterManager.clearTransactionFilters);
            }
        },

        renderActiveSiteList: () => {
            if (!activeSiteList) return;
            activeSiteList.innerHTML = '';
            const sortedSites = [...dataManager.appData.sites].sort(); 

            if (sortedSites.length === 0) {
                activeSiteList.innerHTML = '<li style="text-align: center;">Nenhuma sala cadastrada.</li>';
                return;
            }

            sortedSites.forEach(site => {
                const listItem = document.createElement('li');
                listItem.innerHTML = `
                    <span>${site}</span>
                    <div>
                        <button class="delete-site-btn" data-site="${site}">Remover</button>
                    </div>
                `;
                activeSiteList.appendChild(listItem);
            });

            // Add event listener for delete buttons
            activeSiteList.querySelectorAll('.delete-site-btn').forEach(button => {
                button.addEventListener('click', async (e) => {
                    const siteToRemove = e.target.dataset.site;
                    ui.showCustomConfirm(
                        `Tem certeza que deseja remover a sala "${siteToRemove}"? Isso removerá também todos os dados de bankroll inicial associados a ela.`,
                        async () => {
                            ui.showLoading('Removendo sala...');
                            await dataManager.removeSite(siteToRemove);
                            ui.hideLoading();
                            await ui.showCustomAlert(`Sala "${siteToRemove}" removida com sucesso!`, 'Removido');
                            render.renderAllViews();
                        },
                        () => {},
                        'Confirmar Remoção de Sala'
                    );
                });
            });
        },

        renderSiteBankrolls: () => {
            if (!siteCurrentBankrollList) return;
            siteCurrentBankrollList.innerHTML = '';

            const initialBankrolls = dataManager.appData.initialBankrolls;
            const tournaments = dataManager.appData.tournaments;
            const transactions = dataManager.appData.transactions;

            const sitesWithBankrollData = {};

            // Calculate profit/loss from tournaments per site
            tournaments.forEach(t => {
                const totalBuyin = t.buyin * (t.reentries + 1);
                const profit = t.payout - totalBuyin;
                sitesWithBankrollData[t.site] = (sitesWithBankrollData[t.site] || 0) + profit;
            });

            // Incorporate transactions per site
            transactions.forEach(tx => {
                if (tx.type === 'Depósito') {
                    sitesWithBankrollData[tx.site] = (sitesWithBankrollData[tx.site] || 0) + tx.amount;
                } else if (tx.type === 'Saque') {
                    sitesWithBankrollData[tx.site] = (sitesWithBankrollData[tx.site] || 0) - tx.amount;
                }
            });

            // Combine with initial bankrolls and render
            let hasData = false;
            for (const siteName of dataManager.appData.sites) {
                const initial = initialBankrolls[siteName] || 0;
                const netChange = sitesWithBankrollData[siteName] || 0;
                const currentBalance = initial + netChange;
                hasData = true;

                const card = document.createElement('div');
                card.className = 'site-bankroll-card card';
                const balanceClass = currentBalance >= 0 ? 'positive' : 'negative';

                card.innerHTML = `
                    <h4>${siteName}</h4>
                    <div class="metric-row">
                        <span class="metric-label">Bankroll Inicial:</span>
                        <span class="metric-value">R$ ${initial.toFixed(2)}</span>
                    </div>
                    <div class="metric-row">
                        <span class="metric-label">Lucro/Prejuízo (Torneios):</span>
                        <span class="metric-value ${netChange >= 0 ? 'positive' : 'negative'}">R$ ${netChange.toFixed(2)}</span>
                    </div>
                    <div class="metric-row">
                        <span class="metric-label">Saldo Atual:</span>
                        <span class="metric-value ${balanceClass}">R$ ${currentBalance.toFixed(2)}</span>
                    </div>
                `;
                siteCurrentBankrollList.appendChild(card);
            }

            if (!hasData) {
                siteCurrentBankrollList.innerHTML = '<p class="text-center">Nenhum dado de bankroll por sala para exibir. Adicione salas e transações.</p>';
            }

            if (bankrollTotalBalanceDisplay) {
                bankrollTotalBalanceDisplay.textContent = `R$ ${dataManager.calculateBankroll().toFixed(2)}`;
                bankrollTotalBalanceDisplay.parentElement.classList.toggle('positive', dataManager.calculateBankroll() >= 0);
                bankrollTotalBalanceDisplay.parentElement.classList.toggle('negative', dataManager.calculateBankroll() < 0);
            }
        },

        renderDashboardCharts: () => {
            const profitLossOverTimeCtx = document.getElementById('profitLossOverTimeChart');
            const profitLossBySiteCtx = document.getElementById('profitLossBySiteChart');

            // Data for Profit/Loss Over Time Chart
            const aggregatedData = {};
            dataManager.appData.tournaments.forEach(t => {
                const date = t.date;
                const profit = t.payout - (t.buyin * (t.reentries + 1));
                if (!aggregatedData[date]) {
                    aggregatedData[date] = 0;
                }
                aggregatedData[date] += profit;
            });

            // Sort dates
            const sortedDates = Object.keys(aggregatedData).sort((a, b) => new Date(a) - new Date(b));
            const cumulativeProfitLoss = [];
            let currentCumulative = 0;
            sortedDates.forEach(date => {
                currentCumulative += aggregatedData[date];
                cumulativeProfitLoss.push(currentCumulative);
            });

            if (bankrollEvolutionChartInstance) {
                bankrollEvolutionChartInstance.destroy();
            }
            if (profitLossOverTimeCtx) {
                bankrollEvolutionChartInstance = new Chart(profitLossOverTimeCtx, {
                    type: 'line',
                    data: {
                        labels: sortedDates,
                        datasets: [{
                            label: 'Evolução do Lucro/Prejuízo (R$)',
                            data: cumulativeProfitLoss,
                            borderColor: getCssVariable('--accent-color'),
                            backgroundColor: 'rgba(97, 218, 251, 0.2)',
                            fill: true,
                            tension: 0.1
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                            x: {
                                type: 'time', 
                                time: {
                                    unit: 'day',
                                    tooltipFormat: 'dd/MM/yyyy',
                                    displayFormats: {
                                        day: 'dd/MM'
                                    }
                                },
                                title: {
                                    display: true,
                                    text: 'Data'
                                },
                                ticks: {
                                    color: getCssVariable('--text-color-medium')
                                },
                                grid: {
                                    color: getCssVariable('--border-color')
                                }
                            },
                            y: {
                                beginAtZero: true,
                                title: {
                                    display: true,
                                    text: 'Lucro/Prejuízo (R$)'
                                },
                                ticks: {
                                    color: getCssVariable('--text-color-medium')
                                },
                                grid: {
                                    color: getCssVariable('--border-color')
                                }
                            }
                        }
                    }
                });
            }

            // Data for Profit/Loss By Site Chart
            const profitLossBySite = {};
            dataManager.appData.tournaments.forEach(t => {
                const site = t.site;
                const profit = t.payout - (t.buyin * (t.reentries + 1));
                if (!profitLossBySite[site]) {
                    profitLossBySite[site] = 0;
                }
                profitLossBySite[site] += profit;
            });

            const siteLabels = Object.keys(profitLossBySite);
            const siteProfits = Object.values(profitLossBySite);

            const backgroundColors = siteProfits.map(profit => 
                profit >= 0 ? getCssVariable('--green-positive') : getCssVariable('--red-negative')
            );

            if (profitLossBySiteChartInstance) {
                profitLossBySiteChartInstance.destroy();
            }
            if (profitLossBySiteCtx) {
                profitLossBySiteChartInstance = new Chart(profitLossBySiteCtx, {
                    type: 'bar',
                    data: {
                        labels: siteLabels,
                        datasets: [{
                            label: 'Lucro/Prejuízo por Sala (R$)',
                            data: siteProfits,
                            backgroundColor: backgroundColors,
                            borderColor: backgroundColors.map(color => color.replace('0.2', '1')),
                            borderWidth: 1
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                            x: {
                                title: {
                                    display: true,
                                    text: 'Sala de Poker'
                                },
                                ticks: {
                                    color: getCssVariable('--text-color-medium')
                                },
                                grid: {
                                    color: getCssVariable('--border-color')
                                }
                            },
                            y: {
                                beginAtZero: true,
                                title: {
                                    display: true,
                                    text: 'Lucro/Prejuízo (R$)'
                                },
                                ticks: {
                                    color: getCssVariable('--text-color-medium')
                                },
                                grid: {
                                    color: getCssVariable('--border-color')
                                }
                            }
                        }
                    }
                });
            }
        },

        renderAllViews: () => {
            render.renderDashboard();
            render.renderTournamentsTable();
            render.renderTransactionsTable();
            render.renderReports();
            render.renderExportData();
            render.renderSiteOptions();
            render.renderActiveSiteList(); 
            render.renderSiteBankrolls();
            render.renderDashboardCharts();
            render.renderGoalsTable(); 
            render.renderJournalEntries(); 
            render.renderStudyResources(); 
            render.renderSoftwareList(); 

            // Reset forms after rendering
            if (calcCurrentBankrollInput) calcCurrentBankrollInput.value = '';
            if (calcRiskPercentageInput) calcRiskPercentageInput.value = '1';
            if (suggestedBuyinSpan) suggestedBuyinSpan.textContent = 'R$ 0,00';
            if (buyinWarningsSpan) {
                buyinWarningsSpan.textContent = 'Nenhum';
                buyinWarningsSpan.classList.remove('warning');
            }
            tournamentForm.resetTournamentForm();
            transactionForm.resetTransactionForm();
            goalManager.resetGoalForm(); 
            journalManager.resetJournalForm(); 
            studyManager.resetStudyResourceForm(); 
            softwareManager.resetSoftwareForm(); 
            importDataJsonInput.value = ''; // Clear import textarea
        }
    };

    const getCssVariable = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

    // --- 7. Gestão de Formulários ---
    const tournamentForm = {
        loadTournamentForEdit: (id) => {
            const tournament = dataManager.appData.tournaments.find(t => t.id === id);
            if (tournament) {
                dateInput.value = tournament.date;
                siteSelect.value = tournament.site;
                nameInput.value = tournament.tournamentName;
                buyinInput.value = tournament.buyin;
                reentriesInput.value = tournament.reentries;
                payoutInput.value = tournament.payout;
                tournamentNotesInput.value = tournament.notes || ''; 

                addTournamentForm.dataset.editId = id;
                if (submitTournamentBtn) submitTournamentBtn.textContent = 'Atualizar Torneio';
                ui.clearAllValidationMessages();
                viewManager.showView('tournaments'); 
            }
        },
        resetTournamentForm: () => {
            if (addTournamentForm) addTournamentForm.reset();
            delete addTournamentForm.dataset.editId;
            if (submitTournamentBtn) submitTournamentBtn.textContent = 'Adicionar Torneio';
            ui.clearAllValidationMessages();
            const today = new Date().toISOString().split('T')[0];
            if (dateInput) {
                dateInput.value = today;
            }
            if (siteSelect) {
                siteSelect.value = '';
            }
            if (tournamentNotesInput) { 
                tournamentNotesInput.value = '';
            }
        },
        init: () => {
            if (addTournamentForm) {
                addTournamentForm.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    ui.clearAllValidationMessages();

                    let isValid = true;

                    isValid = ui.validateField(dateInput, !!dateInput.value, 'Data é obrigatória.') && isValid;
                    isValid = ui.validateField(siteSelect, !!siteSelect.value, 'Selecione um site.') && isValid;
                    isValid = ui.validateField(nameInput, !!nameInput.value.trim(), 'Nome do torneio é obrigatório.') && isValid;
                    isValid = ui.validateField(buyinInput, !isNaN(parseFloat(buyinInput.value)) && parseFloat(buyinInput.value) >= 0, 'Buy-in deve ser um número positivo.') && isValid;
                    isValid = ui.validateField(reentriesInput, !isNaN(parseInt(reentriesInput.value)) && parseInt(reentriesInput.value) >= 0, 'Re-entradas deve ser um número inteiro não negativo.') && isValid;
                    isValid = ui.validateField(payoutInput, !isNaN(parseFloat(payoutInput.value)) && parseFloat(payoutInput.value) >= 0, 'Premiação deve ser um número positivo ou zero.') && isValid;

                    if (!isValid) {
                        await ui.showCustomAlert('Por favor, corrija os erros no formulário.', 'Erro de Validação');
                        return;
                    }

                    ui.showLoading('Salvando torneio...');
                    const idToUse = addTournamentForm.dataset.editId || Date.now().toString();

                    const tournamentData = {
                        id: idToUse,
                        date: dateInput.value,
                        site: siteSelect.value,
                        format: 'MTT', // Always MTT now
                        tournamentName: nameInput.value, 
                        buyin: parseFloat(buyinInput.value),
                        reentries: parseInt(reentriesInput.value),
                        payout: parseFloat(payoutInput.value),
                        notes: tournamentNotesInput.value.trim() 
                    };

                    await dataManager.saveTournament(tournamentData);
                    
                    ui.hideLoading();
                    await ui.showCustomAlert(`Torneio ${addTournamentForm.dataset.editId ? 'atualizado' : 'adicionado'} com sucesso!`, 'Sucesso!');
                    render.renderAllViews();
                    tournamentForm.resetTournamentForm();
                });
            }

            if (tournamentResetBtn) {
                tournamentResetBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    ui.showCustomConfirm(
                        'Tem certeza que deseja limpar todos os campos do formulário de torneio?',
                        () => tournamentForm.resetTournamentForm(),
                        () => {}
                    );
                });
            }
        }
    };

    const transactionForm = {
        loadTransactionForEdit: (id) => {
            const transaction = dataManager.appData.transactions.find(t => t.id === id);
            if (transaction) {
                transactionDateInput.value = transaction.date;
                transactionSiteSelect.value = transaction.site;
                transactionAmountInput.value = transaction.amount;
                transactionNotesInput.value = transaction.notes || ''; 
                if (transactionFormEl) { 
                    transactionFormEl.dataset.editId = id;
                }
                if (addDepositBtn) addDepositBtn.textContent = 'Atualizar Depósito';
                if (addWithdrawBtn) addWithdrawBtn.textContent = 'Atualizar Saque';
                if (addDepositBtn) addDepositBtn.dataset.originalType = transaction.type; 
                if (addWithdrawBtn) addWithdrawBtn.dataset.originalType = transaction.type; 
                ui.clearAllValidationMessages();
                viewManager.showView('transactions'); 
            }
        },
        resetTransactionForm: () => {
            if (transactionFormEl) transactionFormEl.reset();
            delete transactionFormEl.dataset.editId;
            if (addDepositBtn) addDepositBtn.textContent = 'Depósito';
            if (addWithdrawBtn) addWithdrawBtn.textContent = 'Saque';
            delete addDepositBtn.dataset.originalType;
            delete addWithdrawBtn.dataset.originalType;
            ui.clearAllValidationMessages();
            const today = new Date().toISOString().split('T')[0];
            if (transactionDateInput) {
                transactionDateInput.value = today;
            }
            if (transactionSiteSelect) {
                transactionSiteSelect.value = '';
            }
            if (transactionAmountInput) {
                transactionAmountInput.value = '';
            }
            if (transactionNotesInput) { 
                transactionNotesInput.value = '';
            }
        },
        addTransaction: async (type) => {
            ui.clearAllValidationMessages();

            let isValid = true;

            isValid = ui.validateField(transactionDateInput, !!transactionDateInput.value, 'Data é obrigatória.') && isValid;
            isValid = ui.validateField(transactionSiteSelect, !!transactionSiteSelect.value, 'Selecione um site.') && isValid;
            isValid = ui.validateField(transactionAmountInput, !isNaN(parseFloat(transactionAmountInput.value)) && parseFloat(transactionAmountInput.value) > 0, 'Valor deve ser um número positivo.') && isValid;
            
            if (!isValid) {
                await ui.showCustomAlert('Por favor, corrija os erros no formulário.', 'Erro de Validação');
                return;
            }

            ui.showLoading('Registrando transação...');
            
            const idToUse = transactionFormEl.dataset.editId || Date.now().toString();

            const transactionData = {
                id: idToUse,
                date: transactionDateInput.value,
                site: transactionSiteSelect.value,
                type: type,
                amount: parseFloat(transactionAmountInput.value),
                notes: transactionNotesInput.value.trim() 
            };

            await dataManager.saveTransaction(transactionData);
            
            ui.hideLoading();
            await ui.showCustomAlert(`Transação de ${type} de R$ ${transactionData.amount.toFixed(2)} ${transactionFormEl.dataset.editId ? 'atualizada' : 'registrada'} com sucesso!`, 'Sucesso!');
            render.renderAllViews();
            transactionForm.resetTransactionForm();
        },
        init: () => {
            if (addDepositBtn) {
                addDepositBtn.addEventListener('click', () => {
                    transactionForm.addTransaction('Depósito');
                });
            }

            if (addWithdrawBtn) {
                addWithdrawBtn.addEventListener('click', () => {
                    transactionForm.addTransaction('Saque');
                });
            }

            if (transactionResetBtn) {
                transactionResetBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    ui.showCustomConfirm(
                        'Tem certeza que deseja limpar todos os campos do formulário de transação?',
                        () => transactionForm.resetTransactionForm(),
                        () => {}
                    );
                });
            }
        }
    };

    const goalManager = { 
        loadGoalForEdit: (id) => {
            const goal = dataManager.appData.goals.find(g => g.id === id);
            if (goal) {
                goalDescriptionInput.value = goal.description;
                goalTargetAmountInput.value = goal.targetAmount || '';
                goalDueDateInput.value = goal.dueDate || '';

                addGoalForm.dataset.editId = id;
                if (addGoalButton) addGoalButton.textContent = 'Atualizar Meta';
                ui.clearAllValidationMessages();
                viewManager.showView('goals');
            }
        },
        resetGoalForm: () => {
            if (addGoalForm) addGoalForm.reset();
            delete addGoalForm.dataset.editId;
            if (addGoalButton) addGoalButton.textContent = 'Adicionar Meta';
            ui.clearAllValidationMessages();
            if (goalDescriptionInput) goalDescriptionInput.value = '';
            if (goalTargetAmountInput) goalTargetAmountInput.value = '';
            if (goalDueDateInput) goalDueDateInput.value = '';
        },
        addGoal: async () => {
            ui.clearAllValidationMessages();

            const description = goalDescriptionInput.value.trim();
            const targetAmount = goalTargetAmountInput.value ? parseFloat(goalTargetAmountInput.value) : null;
            const dueDate = goalDueDateInput.value || null;

            let isValid = ui.validateField(goalDescriptionInput, !!description, 'Descrição da meta é obrigatória.');

            if (goalTargetAmountInput.value && (isNaN(targetAmount) || targetAmount < 0)) {
                ui.setValidationMessage(goalTargetAmountInput, 'Valor alvo deve ser um número positivo ou vazio.', false);
                isValid = false;
            } else {
                ui.setValidationMessage(goalTargetAmountInput, '', true);
            }

            if (!isValid) {
                await ui.showCustomAlert('Por favor, corrija os erros no formulário.', 'Erro de Validação');
                return;
            }

            ui.showLoading('Salvando meta...');
            const idToUse = addGoalForm.dataset.editId || Date.now().toString();

            const goalData = {
                id: idToUse,
                description: description,
                targetAmount: targetAmount,
                dueDate: dueDate
            };

            await dataManager.saveGoal(goalData);
            
            ui.hideLoading();
            await ui.showCustomAlert(`Meta ${addGoalForm.dataset.editId ? 'atualizada' : 'adicionada'} com sucesso!`, 'Sucesso!');
            render.renderAllViews();
            goalManager.resetGoalForm();
        },
        init: () => {
            if (addGoalForm) {
                addGoalForm.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    goalManager.addGoal();
                });
            }
            if (goalResetBtn) {
                goalResetBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    ui.showCustomConfirm(
                        'Tem certeza que deseja limpar todos os campos do formulário de meta?',
                        () => goalManager.resetGoalForm(),
                        () => {}
                    );
                });
            }
        }
    };

    const journalManager = { 
        loadJournalEntryForEdit: (id) => {
            const entry = dataManager.appData.journalEntries.find(e => e.id === id);
            if (entry) {
                journalDateInput.value = entry.date;
                journalNotesInput.value = entry.notes || '';

                addJournalEntryForm.dataset.editId = id;
                if (submitJournalBtn) submitJournalBtn.textContent = 'Atualizar Entrada';
                ui.clearAllValidationMessages();
                viewManager.showView('journal');
            }
        },
        resetJournalForm: () => {
            if (addJournalEntryForm) addJournalEntryForm.reset();
            delete addJournalEntryForm.dataset.editId;
            if (submitJournalBtn) submitJournalBtn.textContent = 'Adicionar Entrada';
            ui.clearAllValidationMessages(); 
            const today = new Date().toISOString().split('T')[0];
            if (journalDateInput) journalDateInput.value = today;
            if (journalNotesInput) journalNotesInput.value = '';
        },
        addJournalEntry: async () => {
            ui.clearAllValidationMessages();

            let isValid = true;
            isValid = ui.validateField(journalDateInput, !!journalDateInput.value, 'Data é obrigatória.') && isValid;
            isValid = ui.validateField(journalNotesInput, !!journalNotesInput.value.trim(), 'Notas não podem estar vazias.') && isValid;

            if (!isValid) {
                await ui.showCustomAlert('Por favor, corrija os erros no formulário.', 'Erro de Validação');
                return;
            }

            ui.showLoading('Salvando entrada do diário...');
            const idToUse = addJournalEntryForm.dataset.editId || Date.now().toString();

            const entryData = {
                id: idToUse,
                date: journalDateInput.value,
                notes: journalNotesInput.value.trim()
            };

            await dataManager.saveJournalEntry(entryData);
            
            ui.hideLoading();
            await ui.showCustomAlert(`Entrada do diário ${addJournalEntryForm.dataset.editId ? 'atualizada' : 'adicionada'} com sucesso!`, 'Sucesso!');
            render.renderAllViews();
            journalManager.resetJournalForm();
        },
        init: () => {
            if (addJournalEntryForm) {
                addJournalEntryForm.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    journalManager.addJournalEntry();
                });
            }
            if (journalResetBtn) {
                journalResetBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    ui.showCustomConfirm(
                        'Tem certeza que deseja limpar todos os campos do formulário do diário?',
                        () => journalManager.resetJournalForm(),
                        () => {}
                    );
                });
            }
        }
    };

    const studyManager = { 
        loadStudyResourceForEdit: (id) => {
            const resource = dataManager.appData.studyResources.find(r => r.id === id);
            if (resource) {
                studyTitleInput.value = resource.title;
                studyTypeSelect.value = resource.type;
                studyAuthorInput.value = resource.author || '';
                studyLinkInput.value = resource.link || '';
                studyCompletionDateInput.value = resource.completionDate || '';
                studyNotesInput.value = resource.notes || '';

                addStudyResourceForm.dataset.editId = id;
                if (submitStudyResourceBtn) submitStudyResourceBtn.textContent = 'Atualizar Recurso';
                ui.clearAllValidationMessages();
                viewManager.showView('study-library');
            }
        },
        resetStudyResourceForm: () => {
            if (addStudyResourceForm) addStudyResourceForm.reset();
            delete addStudyResourceForm.dataset.editId;
            if (submitStudyResourceBtn) submitStudyResourceBtn.textContent = 'Adicionar Recurso';
            ui.clearAllValidationMessages(); 
            if (studyTitleInput) studyTitleInput.value = '';
            if (studyTypeSelect) studyTypeSelect.value = '';
            if (studyAuthorInput) studyAuthorInput.value = '';
            if (studyLinkInput) studyLinkInput.value = '';
            if (studyCompletionDateInput) studyCompletionDateInput.value = '';
            if (studyNotesInput) studyNotesInput.value = '';
        },
        addStudyResource: async () => {
            ui.clearAllValidationMessages();

            let isValid = true;
            isValid = ui.validateField(studyTitleInput, !!studyTitleInput.value.trim(), 'Título é obrigatório.') && isValid;
            isValid = ui.validateField(studyTypeSelect, !!studyTypeSelect.value, 'Tipo é obrigatório.') && isValid;

            if (!isValid) {
                await ui.showCustomAlert('Por favor, corrija os erros no formulário.', 'Erro de Validação');
                return;
            }

            ui.showLoading('Salvando recurso de estudo...');
            const idToUse = addStudyResourceForm.dataset.editId || Date.now().toString();

            const resourceData = {
                id: idToUse,
                title: studyTitleInput.value.trim(),
                type: studyTypeSelect.value,
                author: studyAuthorInput.value.trim(),
                link: studyLinkInput.value.trim(),
                completionDate: studyCompletionDateInput.value || null,
                notes: studyNotesInput.value.trim()
            };

            await dataManager.saveStudyResource(resourceData);
            
            ui.hideLoading();
            await ui.showCustomAlert(`Recurso de estudo ${addStudyResourceForm.dataset.editId ? 'atualizado' : 'adicionado'} com sucesso!`, 'Sucesso!');
            render.renderAllViews();
            studyManager.resetStudyResourceForm();
        },
        init: () => {
            if (addStudyResourceForm) {
                addStudyResourceForm.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    studyManager.addStudyResource();
                });
            }
            if (studyResourceResetBtn) {
                studyResourceResetBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    ui.showCustomConfirm(
                        'Tem certeza que deseja limpar todos os campos do formulário de recurso de estudo?',
                        () => studyManager.resetStudyResourceForm(),
                        () => {}
                    );
                });
            }
        }
    };

    const softwareManager = { 
        loadSoftwareForEdit: (id) => {
            const software = dataManager.appData.software.find(s => s.id === id);
            if (software) {
                softwareNameInput.value = software.name;
                softwareCostInput.value = software.cost;
                softwarePurchaseDateInput.value = software.purchaseDate || '';
                softwareExpirationDateInput.value = software.expirationDate || '';
                softwareNotesInput.value = software.notes || '';

                addSoftwareForm.dataset.editId = id;
                if (submitSoftwareBtn) submitSoftwareBtn.textContent = 'Atualizar Ferramenta';
                ui.clearAllValidationMessages();
                viewManager.showView('software-management');
            }
        },
        resetSoftwareForm: () => {
            if (addSoftwareForm) addSoftwareForm.reset();
            delete addSoftwareForm.dataset.editId;
            if (submitSoftwareBtn) submitSoftwareBtn.textContent = 'Adicionar Ferramenta';
            ui.clearAllValidationMessages(); 
            if (softwareNameInput) softwareNameInput.value = '';
            if (softwareCostInput) softwareCostInput.value = '0';
            if (softwarePurchaseDateInput) softwarePurchaseDateInput.value = '';
            if (softwareExpirationDateInput) softwareExpirationDateInput.value = '';
            if (softwareNotesInput) softwareNotesInput.value = '';
        },
        addSoftware: async () => {
            ui.clearAllValidationMessages();

            let isValid = true;
            isValid = ui.validateField(softwareNameInput, !!softwareNameInput.value.trim(), 'Nome da ferramenta é obrigatório.') && isValid;
            isValid = ui.validateField(softwareCostInput, !isNaN(parseFloat(softwareCostInput.value)) && parseFloat(softwareCostInput.value) >= 0, 'Custo deve ser um número positivo ou zero.') && isValid;

            if (!isValid) {
                await ui.showCustomAlert('Por favor, corrija os erros no formulário.', 'Erro de Validação');
                return;
            }

            ui.showLoading('Salvando ferramenta...');
            const idToUse = addSoftwareForm.dataset.editId || Date.now().toString();

            const softwareData = {
                id: idToUse,
                name: softwareNameInput.value.trim(),
                cost: parseFloat(softwareCostInput.value),
                purchaseDate: softwarePurchaseDateInput.value || null,
                expirationDate: softwareExpirationDateInput.value || null,
                notes: softwareNotesInput.value.trim()
            };

            await dataManager.saveSoftware(softwareData);
            
            ui.hideLoading();
            await ui.showCustomAlert(`Ferramenta ${addSoftwareForm.dataset.editId ? 'atualizada' : 'adicionada'} com sucesso!`, 'Sucesso!');
            render.renderAllViews();
            softwareManager.resetSoftwareForm();
        },
        init: () => {
            if (addSoftwareForm) {
                addSoftwareForm.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    softwareManager.addSoftware();
                });
            }
            if (softwareResetBtn) {
                softwareResetBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    ui.showCustomConfirm(
                        'Tem certeza que deseja limpar todos os campos do formulário de ferramenta?',
                        () => softwareManager.resetSoftwareForm(),
                        () => {}
                    );
                });
            }
        }
    };

    const siteManager = {
        init: () => {
            if (addSiteButton) {
                addSiteButton.addEventListener('click', async () => {
                    const newSiteName = newSiteNameInput.value.trim();
                    let isValid = ui.validateField(newSiteNameInput, !!newSiteName, 'O nome da sala não pode estar vazio.');
                    if (isValid && dataManager.appData.sites.includes(newSiteName)) {
                        ui.setValidationMessage(newSiteNameInput, `A sala "${newSiteName}" já existe.`, false);
                        isValid = false;
                    }
                    if (!isValid) return;
                    
                    ui.showLoading('Adicionando sala...');

                    await dataManager.addSite(newSiteName);
                    
                    newSiteNameInput.value = '';
                    ui.hideLoading();
                    await ui.showCustomAlert(`Sala "${newSiteName}" adicionada com sucesso!`, 'Sucesso!');
                    render.renderAllViews();
                });
            }

            if (document.getElementById('add-site-reset-btn')) {
                document.getElementById('add-site-reset-btn').addEventListener('click', (e) => {
                    e.preventDefault();
                    ui.showCustomConfirm(
                        'Tem certeza que deseja limpar o campo "Nome da Nova Sala"?',
                        () => { if (addSiteForm) addSiteForm.reset(); ui.clearAllValidationMessages(); },
                        () => {}
                    );
                });
            }
        }
    };

    const manageBankrollForm = {
        updateInitialBankrollAmountInput: (e) => {
            const selectedSite = e.target.value;
            initialBankrollAmountInput.value = dataManager.appData.initialBankrolls[selectedSite] || 0;
        },
        init: () => {
            if (setInitialBankrollButton) {
                setInitialBankrollButton.addEventListener('click', async () => {
                    const selectedSite = initialBankrollSiteSelect.value;
                    const amount = parseFloat(initialBankrollAmountInput.value);
                    let isValid = true;

                    isValid = ui.validateField(initialBankrollSiteSelect, !!selectedSite, 'Por favor, selecione uma sala.') && isValid;
                    isValid = ui.validateField(initialBankrollAmountInput, !isNaN(amount) && amount >= 0, 'Insira um valor numérico válido (maior ou igual a zero).') && isValid;

                    if (!isValid) return;

                    ui.showLoading('Salvando bankroll inicial...');

                    await dataManager.setInitialBankroll(selectedSite, amount);
                    
                    ui.hideLoading();
                    await ui.showCustomAlert(`Bankroll inicial de R$ ${amount.toFixed(2)} salvo para "${selectedSite}".`, 'Sucesso!');
                    render.renderAllViews();
                    initialBankrollAmountInput.value = '';
                    initialBankrollSiteSelect.value = '';
                });
            }

            if (document.getElementById('initial-bankroll-reset-btn')) {
                document.getElementById('initial-bankroll-reset-btn').addEventListener('click', (e) => {
                    e.preventDefault();
                    ui.showCustomConfirm(
                        'Tem certeza que deseja limpar os campos do formulário de bankroll inicial?',
                        () => { if (initialBankrollForm) initialBankrollForm.reset(); ui.clearAllValidationMessages(); },
                        () => {}
                    );
                });
            }
        }
    };

    const calculator = {
        init: () => {
            if (calculateBuyinButton) {
                calculateBuyinButton.addEventListener('click', () => {
                    ui.clearAllValidationMessages();

                    const currentBankroll = parseFloat(calcCurrentBankrollInput.value);
                    const riskPercentage = parseFloat(calcRiskPercentageInput.value);
                    let warnings = [];
                    let isValid = true;

                    isValid = ui.validateField(calcCurrentBankrollInput, !isNaN(currentBankroll) && currentBankroll > 0, 'Bankroll atual deve ser um número positivo.') && isValid;
                    isValid = ui.validateField(calcRiskPercentageInput, !isNaN(riskPercentage) && riskPercentage > 0 && riskPercentage <= 100, 'Percentual de risco inválido (0.1 a 100).') && isValid;

                    if (!isValid) {
                        if (suggestedBuyinSpan) suggestedBuyinSpan.textContent = 'R$ 0,00';
                        if (buyinWarningsSpan) {
                            buyinWarningsSpan.textContent = warnings.join(' ');
                            buyinWarningsSpan.classList.add('warning');
                        }
                        return;
                    }

                    const suggestedBuyin = (currentBankroll * (riskPercentage / 100));
                    if (suggestedBuyinSpan) suggestedBuyinSpan.textContent = `R$ ${suggestedBuyin.toFixed(2)}`;
                    if (buyinWarningsSpan) {
                        buyinWarningsSpan.textContent = 'Nenhum';
                        buyinWarningsSpan.classList.remove('warning');
                    }

                    if (suggestedBuyin < 5 && riskPercentage > 1) {
                        warnings.push('Para bankrolls muito pequenos, considere um percentual de risco menor ou um buy-in fixo.');
                    } else if (suggestedBuyin > 100 && riskPercentage > 5) {
                        warnings.push('Com buy-ins altos, um risco percentual alto pode ser arriscado. Reveja sua estratégia.');
                    } else if (riskPercentage < 1 && currentBankroll > 0) {
                        warnings.push('Risco muito baixo, pode demorar para subir de limites. Considere um pouco mais de agressividade.');
                    }

                    if (warnings.length > 0) {
                        if (buyinWarningsSpan) {
                            buyinWarningsSpan.textContent = warnings.join(' ');
                            buyinWarningsSpan.classList.add('warning');
                        }
                    }
                });
            }

            if (document.getElementById('calculator-reset-btn')) {
                document.getElementById('calculator-reset-btn').addEventListener('click', (e) => {
                    e.preventDefault();
                    ui.showCustomConfirm(
                        'Tem certeza que deseja limpar os campos da calculadora?',
                        () => {
                            if (calculatorForm) calculatorForm.reset();
                            ui.clearAllValidationMessages();
                            if (suggestedBuyinSpan) suggestedBuyinSpan.textContent = 'R$ 0,00';
                            if (buyinWarningsSpan) {
                                buyinWarningsSpan.textContent = 'Nenhum';
                                buyinWarningsSpan.classList.remove('warning');
                            }
                        },
                        () => {}
                    );
                });
            }
        }
    };

    // Módulo de Exportação CSV
    const exportCSV = {
        convertToCSV: (arr) => {
            if (arr.length === 0) return '';

            const headers = Object.keys(arr[0]).join(',');
            const rows = arr.map(obj => Object.values(obj).map(field => {
                if (typeof field === 'string' && (field.includes(',') || field.includes('"'))) {
                    return `"${field.replace(/"/g, '""')}"`;
                }
                return field;
            }).join(','));

            return [headers, ...rows].join('\n');
        },

        downloadCSV: (csvString, filename) => {
            const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            if (link.download !== undefined) { 
                const url = URL.createObjectURL(blob);
                link.setAttribute('href', url);
                link.setAttribute('download', filename);
                link.style.visibility = 'hidden';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }
        },

        exportTournamentsToCSV: () => {
            const tournamentsData = dataManager.appData.tournaments.map(t => ({
                Data: t.date,
                Site: t.site,
                Formato: t.format || 'MTT', 
                'Nome do Torneio': t.tournamentName,
                'Buy-in': t.buyin,
                'Re-entradas': t.reentries,
                Premiação: t.payout,
                'Buy-in Total': (t.buyin * (t.reentries + 1)).toFixed(2),
                'Lucro/Prejuízo': (t.payout - (t.buyin * (t.reentries + 1))).toFixed(2),
                Notas: t.notes || ''
            }));
            const csv = exportCSV.convertToCSV(tournamentsData);
            exportCSV.downloadCSV(csv, 'torneios.csv');
            ui.showCustomAlert('Dados de torneios exportados para CSV!', 'Exportação Concluída');
        },

        exportTransactionsToCSV: () => {
            const transactionsData = dataManager.appData.transactions.map(t => ({
                Data: t.date,
                Site: t.site,
                Tipo: t.type,
                Valor: t.amount.toFixed(2),
                Notas: t.notes || ''
            }));
            const csv = exportCSV.convertToCSV(transactionsData);
            exportCSV.downloadCSV(csv, 'transacoes.csv');
            ui.showCustomAlert('Dados de transações exportados para CSV!', 'Exportação Concluída');
        }
    };

    // Módulo de Importação de Dados
    const importManager = {
        importJsonData: async () => {
            const jsonData = importDataJsonInput.value.trim();
            if (!jsonData) {
                ui.showCustomAlert('Por favor, cole os dados JSON na área de texto.', 'Erro de Importação');
                return;
            }

            ui.showCustomConfirm(
                'A importação de dados irá substituir TODOS os seus dados atuais. Esta ação é IRREVERSÍVEL. Tem certeza que deseja continuar?',
                async () => {
                    ui.showLoading('Importando dados...');
                    const success = dataManager.importData(jsonData);
                    ui.hideLoading();
                    if (success) {
                        await ui.showCustomAlert('Dados importados com sucesso! A página será recarregada.', 'Sucesso!');
                        location.reload(); 
                    } else {
                        await ui.showCustomAlert('Falha ao importar dados. Verifique o formato JSON. Pode ser que o JSON esteja mal formatado ou incompleto.', 'Erro de Importação');
                    }
                },
                () => {},
                'Confirmar Importação de Dados Crítica'
            );
        }
    };

    // Módulo de Gestão de Filtros (Aprimorado com Date Ranges)
    const filterManager = {
        clearTournamentFilters: () => {
            if (tournamentFilterDateRange) tournamentFilterDateRange.value = '';
            if (tournamentCustomDateFilters) tournamentCustomDateFilters.style.display = 'none';
            if (tournamentFilterStartDate) tournamentFilterStartDate.value = '';
            if (tournamentFilterEndDate) tournamentFilterEndDate.value = '';
            if (tournamentFilterSite) tournamentFilterSite.value = '';
            render.renderAllViews();
            ui.showCustomAlert('Filtros de torneios limpos!', 'Limpeza de Filtros');
        },
        clearTransactionFilters: () => {
            if (transactionFilterDateRange) transactionFilterDateRange.value = '';
            if (transactionCustomDateFilters) transactionCustomDateFilters.style.display = 'none';
            if (transactionFilterStartDate) transactionFilterStartDate.value = '';
            if (transactionFilterEndDate) transactionFilterEndDate.value = '';
            if (transactionFilterSite) transactionFilterSite.value = '';
            if (transactionFilterType) transactionFilterType.value = '';
            render.renderAllViews();
            ui.showCustomAlert('Filtros de transações limpos!', 'Limpeza de Filtros');
        },
        getDatesForFilter: (type) => { 
            let startDate = null;
            let endDate = null;
            let rangeSelect;
            let customStartDateInput;
            let customEndDateInput;

            if (type === 'tournament') {
                rangeSelect = tournamentFilterDateRange;
                customStartDateInput = tournamentFilterStartDate;
                customEndDateInput = tournamentFilterEndDate;
            } else if (type === 'transaction') {
                rangeSelect = transactionFilterDateRange;
                customStartDateInput = transactionFilterStartDate;
                customEndDateInput = transactionFilterEndDate;
            } 
            else {
                return { startDate: null, endDate: null };
            }

            if (rangeSelect && rangeSelect.value === 'custom') {
                startDate = customStartDateInput.value;
                endDate = customEndDateInput.value;
            } else if (rangeSelect) {
                const dates = dateRangeManager.getDatesForRange(rangeSelect.value);
                startDate = dates.startDate;
                endDate = dates.endDate;
            }
            return { startDate, endDate };
        }
    };


    // --- 8. Lógica de Inicialização Principal ---
    const initApp = async () => {
        ui.showLoading('Inicializando aplicação...');
        loadData(); 
        
        const copyDataBtn = document.getElementById('copy-data-btn');
        if (copyDataBtn) {
            copyDataBtn.addEventListener('click', () => {
                const dataToCopy = document.getElementById('export-data');
                if (dataToCopy) {
                    dataToCopy.select();
                    document.execCommand('copy');
                    const originalText = copyDataBtn.textContent;
                    copyDataBtn.textContent = 'Copiado!';
                    setTimeout(() => {
                        copyDataBtn.textContent = originalText;
                    }, 2000);
                }
            });
        }

        // REMOVED: isLoggedIn check and related login screen logic
        appScreen.classList.remove('hidden'); // Always show the app screen
        ui.hideLoading();
        viewManager.setupNavigation();
        dateRangeManager.setupDateRangeFilters(); 
        viewManager.showView('dashboard'); 
        
        // REMOVED: Login button and password input event listeners

        if (menuToggleButton && sidebar) {
            menuToggleButton.addEventListener('click', () => {
                sidebar.classList.toggle('active');
            });

            sidebar.querySelectorAll('nav ul li a').forEach(link => {
                link.addEventListener('click', () => {
                    if (window.innerWidth <= 768) {
                        sidebar.classList.remove('active');
                    }
                });
            });
        }

        const today = new Date().toISOString().split('T')[0];
        
        if (transactionDateInput) {
            transactionDateInput.value = today;
        }
        if (dateInput) { 
            dateInput.value = today;
        }
        if (journalDateInput) { 
            journalDateInput.value = today;
        }
        if (softwarePurchaseDateInput) { 
            softwarePurchaseDateInput.value = today;
        }


        tournamentForm.init();
        transactionForm.init();
        goalManager.init(); 
        journalManager.init(); 
        studyManager.init(); 
        softwareManager.init(); 
        siteManager.init();
        manageBankrollForm.init();
        calculator.init();

        // Initial render of all views after everything is set up.
        render.renderAllViews();
        
        ui.hideLoading(); 
    };

    initApp(); 
});
