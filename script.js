document.addEventListener('DOMContentLoaded', () => {
    const hostSelect = document.getElementById('hostSelect');
    const generateLifelinesBtn = document.getElementById('generateLifelinesBtn');
    const lifelineDisplay = document.getElementById('lifelineDisplay');
    const grid = document.getElementById('lifelineGrid');

    const allLifelines = [
        { name: "50:50", emoji: "✅", imageUrl: "Images/50-50.png" },
        { name: "Phone-a-Friend", emoji: "📞", imageUrl: "Images/Phone A Friend.png" },
        { name: "Ask the Audience", emoji: "👨‍👩‍👧‍👦", imageUrl: "Images/Ask The Audience.png" },
        { name: "Switch the Question", emoji: "🔄", imageUrl: "Images/Switch The Question.png" },
        { name: "Ask the Nation", emoji: "🌐", imageUrl: "Images/Ask The Nation.png" },
        { name: "Double Dip", emoji: "✌️", imageUrl: "Images/Double Dip.png" },
        { name: "Three Wise Men", emoji: "🧑‍🤝‍🧑", imageUrl: "Images/Three Wise Men.png" },
        { name: "Ask One of the Audience", emoji: "🚶", imageUrl: "Images/Ask One Of The Audience.png" },
        { name: "Ask Three of the Audience", emoji: "🚶‍♂️🚶‍♀️🚶", imageUrl: "Images/Ask Three Of The Audience.png" },
        { name: "Ask the Expert", emoji: "🧠", imageUrl: "Images/Ask The Expert.png" },
        { name: "Ask the Star", emoji: "🌟", imageUrl: "Images/Ask The Star.png" },
        { name: "Jump the Question", emoji: "⏭️", imageUrl: "Images/Jump The Question.png" },
        { name: "Crystal Ball", emoji: "🔮", imageUrl: "Images/Crystal Ball.png" },
        { name: "Plus One", emoji: "➕", imageUrl: "Images/Plus One.png" },
        { name: "Extra Help", emoji: "🤝", imageUrl: "Images/Extra Help.png" },
        { name: "Power Paplu", emoji: "⚡", imageUrl: "Images/Power Paplu.png" },
        { name: "Code Red", emoji: "🚨", imageUrl: "Images/Code Red.png" },
        { name: "Chat Room", emoji: "💬", imageUrl: "Images/Chat Room.png" },
        { name: "Ask the Host", emoji: "🎤", imageUrl: "Images/Ask_The_Host.png" },
        { name: "Ask A Friend", emoji: "🧑‍🤝‍🧑", imageUrl: "Images/Ask A Friend.png" },
        { name: "Ask the Contestants", emoji: "❓", imageUrl: "Images/Ask The Contestants.png" },
        { name: "Cards", emoji: "🃏", imageUrl: "Images/Cards.png" },
        { name: "Sanket Suchak", emoji: "📡", imageUrl: "Images/Signal Indicator.png" },
        { name: "Maha Flip", emoji: "🔀", imageUrl: "Images/Mega Flip.png" }
    ];

    function getFinalImageUrl(lifeline) {
        if (lifeline.name === "Ask the Host") {
            const currentHost = hostSelect.value;
            return lifeline.imageUrl.replace("Ask_The_Host", `Ask_The_Host_${currentHost}`);
        }
        return lifeline.imageUrl;
    }

    function renderPool() {
        if (!grid) return;
        grid.innerHTML = '';
        allLifelines.forEach(lifeline => {
            const card = document.createElement('div');
            card.className = 'lifeline-card bg-gray-700 p-4 rounded-lg flex flex-col items-center text-center border border-gray-600';
            card.innerHTML = `
                <div class="text-2xl mb-2">${lifeline.emoji}</div>
                <img src="${getFinalImageUrl(lifeline)}" alt="${lifeline.name}" class="lifeline-image mb-2" onerror="this.src='https://placehold.co/100x60/1e293b/white?text=${encodeURIComponent(lifeline.name)}'">
                <span class="text-xs font-semibold">${lifeline.name}</span>
            `;
            grid.appendChild(card);
        });
    }

    function shuffleArray(array) {
        const newArr = [...array];
        for (let i = newArr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
        }
        return newArr;
    }

    generateLifelinesBtn.addEventListener('click', () => {
        const numRequested = Math.floor(Math.random() * 3) + 3;
        const selected = shuffleArray(allLifelines).slice(0, numRequested);

        lifelineDisplay.innerHTML = `<p class="mb-4">You have randomly been assigned <span class="text-yellow-400">${numRequested}</span> lifelines:</p>`;
        const ul = document.createElement('ul');
        ul.className = 'grid grid-cols-1 sm:grid-cols-2 gap-4 w-full';

        selected.forEach(lifeline => {
            const li = document.createElement('li');
            li.className = 'flex items-center p-3 bg-gray-600 rounded-lg shadow-md border border-gray-500';
            li.innerHTML = `
                <img src="${getFinalImageUrl(lifeline)}" alt="${lifeline.name}" class="w-12 h-12 object-contain mr-4 bg-gray-800 rounded p-1" onerror="this.src='https://placehold.co/48x48/CCCCCC/000000?text=?';">
                <div class="text-left">
                    <div class="text-sm font-bold text-yellow-300">${lifeline.name}</div>
                </div>
            `;
            ul.appendChild(li);
        });
        lifelineDisplay.appendChild(ul);
    });

    if (hostSelect) hostSelect.addEventListener('change', renderPool);
    renderPool();

    document.getElementById('currentYear').textContent = new Date().getFullYear();
});