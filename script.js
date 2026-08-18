const possibilities = [

    {
        name: "Travel",

        icon: "✈️",

        description:
            "See somewhere new.",

        title:
            "You're going somewhere.",

        descriptionText:
            "Maybe there's somewhere you've been imagining for a while.",

        moneyMessage:
            "Ah. So you're going somewhere. I like that.",

        question:
            "What kind of journey are you imagining?",

        options: [
            "🌍 My first international trip",
            "🏝️ A dream holiday",
            "🎓 Study abroad",
            "💼 Work abroad"
        ],

        tool:
            "Savings Coach",

        toolLink:
            "https://the-savings-coach.vercel.app/",

        product:
            "Dollar Debit Mastercard",

        productLink:
            "https://www.gtbank.co.tz/personal-banking/cards/dollar-debit-mastercard"
    },


    {
        name: "Build",

        icon: "🏗️",

        description:
            "Build something of your own.",

        title:
            "You have an idea.",

        descriptionText:
            "Maybe it's a business, a side hustle, or something you've been thinking about starting.",

        moneyMessage:
            "Something of your own? Ohhh. Now we're talking.",

        question:
            "What are you trying to build?",

        options: [
            "💡 Start a side hustle",
            "🏪 Open a business",
            "🚀 Grow something I already started",
            "🛠️ Build something completely new"
        ],

        tool:
            "Business Man's Brochure",

        toolLink:
            "https://businessman-s-brochure.vercel.app/",

        product:
            "Kinara Account",

        productLink:
            "https://www.gtbank.co.tz/business-banking/sme-banking/gt-kinara-account"
    },


    {
        name: "Learn",

        icon: "📚",

        description:
            "Invest in yourself.",

        title:
            "You're learning something new.",

        descriptionText:
            "A new skill, qualification or experience can change the direction you're heading.",

        moneyMessage:
            "Investing in yourself? I like where this is going.",

        question:
            "What are you investing in?",

        options: [
            "🎓 Education",
            "💻 A new skill",
            "📜 A professional qualification",
            "🧠 Something I've always wanted to learn"
        ],

        tool:
            "Personal Goal Setting",

        toolLink:
            "https://drive.google.com/file/d/1kQxfE6xbMpbFQ0KVO_RPGHm3RCdJ3qRj/view",

        product:
            "Savings Account",

        productLink:
            "https://www.gtbank.co.tz/personal-banking/accounts/savings-investment-accounts/savings-account"
    },


    {
        name: "Own",

        icon: "🏠",

        description:
            "Work toward something that's yours.",

        title:
            "You want something of your own.",

        descriptionText:
            "Sometimes the dream is simply having something you can finally call yours.",

        moneyMessage:
            "Okay. We're thinking long-term.",

        question:
            "What are you working toward?",

        options: [
            "🏠 My first home",
            "🚗 My first car",
            "💻 Something I need for work",
            "✨ A major personal purchase"
        ],

        tool:
            "Personal Goal Setting",

        toolLink:
            "https://drive.google.com/file/d/1kQxfE6xbMpbFQ0KVO_RPGHm3RCdJ3qRj/view",

        product:
            "Savings Account",

        productLink:
            "https://www.gtbank.co.tz/personal-banking/accounts/savings-investment-accounts/savings-account"
    },


    {
        name: "Create",

        icon: "✨",

        description:
            "Bring an idea to life.",

        title:
            "You're creating something.",

        descriptionText:
            "An idea doesn't have to stay an idea. Let's see what it could become.",

        moneyMessage:
            "You've had this idea for a while, haven't you?",

        question:
            "What are you creating?",

        options: [
            "🎨 Something creative",
            "📱 Something digital",
            "👗 A product",
            "💡 I don't know yet"
        ],

        tool:
            "Spending Plan",

        toolLink:
            "https://gt-spending-plan.vercel.app/",

        product:
            "Current Account + Digital Banking",

        productLink:
            "https://www.gtbank.co.tz/personal-banking/accounts/current-accounts/current-account"
    },


    {
        name: "Grow",

        icon: "🌱",

        description:
            "Build on what you already have.",

        title:
            "You're ready for what's next.",

        descriptionText:
            "Growth doesn't always mean starting over. Sometimes it means building on what you've already created.",

        moneyMessage:
            "You're not starting from zero. You're building on what you have.",

        question:
            "Where are you looking to grow?",

        options: [
            "📈 My income",
            "💼 My business",
            "🏦 My savings",
            "🌱 Myself"
        ],

        tool:
            "Savings Coach",

        toolLink:
            "https://YOUR-SAVINGS-COACH-LINK-HERE",

        product:
            "Jibakishie Account",

        productLink:
            "https://YOUR-JIBAKISHIE-ACCOUNT-LINK-HERE"
    }

];


let selectedPossibility = null;



function start() {

    show("possibilities");

    loadPossibilities();

}



function loadPossibilities() {

    const box =
        document.getElementById(
            "possibilityChoices"
        );

    box.innerHTML = "";


    possibilities.forEach(
        (possibility, index) => {

            const card =
                document.createElement("div");

            card.className =
                "possibility";


            card.innerHTML = `

                <div>

                    <div class="possibility-icon">

                        ${possibility.icon}

                    </div>

                    <h3>

                        ${possibility.name}

                    </h3>

                    <p>

                        ${possibility.description}

                    </p>

                </div>

            `;


            card.onclick = function() {

                selectedPossibility =
                    possibilities[index];

                explore();

            };


            box.appendChild(card);

        }
    );

}



function explore() {

    show("explore");


    document.getElementById(
        "exploreLabel"
    ).innerHTML =
        selectedPossibility.name;


    document.getElementById(
        "exploreTitle"
    ).innerHTML =
        selectedPossibility.title;


    document.getElementById(
        "exploreDescription"
    ).innerHTML =
        selectedPossibility.descriptionText;


    document.getElementById(
        "moneyMessage"
    ).innerHTML =
        selectedPossibility.moneyMessage;


    document.getElementById(
        "exploreQuestion"
    ).innerHTML =
        selectedPossibility.question;


    const box =
        document.getElementById(
            "exploreOptions"
        );

    box.innerHTML = "";


    selectedPossibility.options.forEach(
        option => {

            const div =
                document.createElement("div");

            div.className =
                "explore-option";

            div.innerHTML =
                option;


            div.onclick = function() {

                reveal();

            };


            box.appendChild(div);

        }
    );

}



function reveal() {

    show("result");


    document.getElementById(
        "possibilityName"
    ).innerHTML =
        selectedPossibility.name;


    document.getElementById(
        "resultIntro"
    ).innerHTML =
        "Money knows where you're headed. Here's what could help you get there.";


    document.getElementById(
        "resultMessage"
    ).innerHTML =
        selectedPossibility.moneyMessage;


    document.getElementById(
        "tool"
    ).innerHTML =
        selectedPossibility.tool;


    document.getElementById(
        "product"
    ).innerHTML =
        selectedPossibility.product;


    document.getElementById(
        "toolLink"
    ).href =
        selectedPossibility.toolLink;


    document.getElementById(
        "productLink"
    ).href =
        selectedPossibility.productLink;

}



function restart() {

    selectedPossibility = null;

    show("possibilities");

    loadPossibilities();

}



function show(id) {

    document
        .querySelectorAll(".screen")
        .forEach(screen => {

            screen.classList.remove(
                "active"
            );

        });


    document
        .getElementById(id)
        .classList.add("active");

}