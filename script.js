
'use strict';

const app = document.querySelector('#app');

const condition = new URLSearchParams(location.search)
    .get('interface')?.toUpperCase() === 'B' ? 'B' : 'A';

const persuasive = condition === 'B';

const survey = 'https://docs.google.com/forms/d/e/1FAIpQLSfvq7aS2SVzbccjn3H3e8-EiNu2NCOlxUEzM01eFpXCvmUBEQ/viewform?usp=dialog';

const money = n => '$' + Math.round(n).toLocaleString('en-US');

const income = 3600;
const expenses = 2900;
const availableBudget = income - expenses;

const plans = [
    ['Accelerated', 7],
    ['Standard', 10],
    ['Flex Advantage', 15],
    ['Extended', 20]
].map(([name, years]) => {
    const r = .065 / 12;
    const n = years * 12;
    const monthly = 30000 * r / (1 - (1 + r) ** (-n));

    return {
        name,
        years,
        monthly,
        total: monthly * n,
        interest: monthly * n - 30000,
        remaining: availableBudget - monthly
    };
});

const financial = [
    ['Outstanding balance', '$30,000'],
    ['Fixed interest rate', '6.5%'],
    ['Monthly take-home', money(income)],
    ['Essential expenses', money(expenses)]
];

function show(html, cls = '') {
    app.className = cls;
    app.innerHTML = html;
    window.scrollTo(0, 0);
    app.querySelector('h1')?.focus({ preventScroll: true });
}

function intro() {
    show(`
        <section class="intro">
            <p class="eyebrow">STUDENT LOAN DECISION STUDY</p>

            <h1 tabindex="-1">Choosing a repayment plan</h1>

            <p>Imagine you have recently graduated from college and are beginning your first full-time job. You are now required to begin repaying your student loans.</p>

            <div class="panel">
                <h3>Your financial situation</h3>

                ${financial.map(([k, v]) => `
                    <p>${k}: ${v}</p>
                `).join('')}
            </div>

            <p>On the next screen, you will be presented with four repayment plans. Review the available options and select the plan you would personally choose in this situation.</p>

            <p>There is no right or wrong answer. Please make your decision as you would in real life.</p>

            <small>This is a hypothetical scenario. No actual financial commitment will be made. Participation is voluntary.</small>

            <button class="primary" id="start">
                View repayment plans
            </button>
        </section>
    `);

    document.querySelector('#start').onclick = repayment;
}

function repayment() {
    show(`
        <nav>
            <span class="brand">everstead.</span>

            <div class="navitems">
                <span>Overview</span>
                <span>My loans</span>
                <span>Repayment plans</span>
                <span>Support</span>
            </div>
        </nav>

        <p class="condition">Interface ${condition}</p>

        <h1 tabindex="-1">Choose your repayment plan</h1>

        <p class="muted">
            Compare your options and choose a plan that fits your financial goals.
        </p>

        <div class="summary">
            ${financial.map(([k, v]) => `
                <div>
                    <small>${k}</small>
                    <strong>${v}</strong>
                </div>
            `).join('')}
        </div>

        <section class="guidance">
            <h2>
                ${persuasive
                    ? 'Make room for your next chapter'
                    : 'Compare repayment options'}
            </h2>

            <p class="muted">
                ${persuasive
                    ? 'Flex Advantage frees up about $180 each month compared with Accelerated.'
                    : 'Each plan differs in repayment term, monthly payment and total interest.'}
            </p>
        </section>

        <section class="cards">

            ${plans.map((p, i) => `
                <article class="plan ${persuasive && i === 2 ? 'recommended' : ''}">

                    <div class="heading">
                        <h3>${p.name}</h3>

                        ${persuasive && i === 2
                            ? '<span class="tag">Recommended</span>'
                            : ''}
                    </div>

                    <small>${p.years}-year term</small>

                    <p class="payment">
                        ${money(p.monthly)} / mo
                    </p>

                    <small>Monthly payment</small>

                    <p class="remaining"
                        ${persuasive
                            ? `style="color:${i < 2 ? '#D64545' : '#18734D'}; font-weight:700;"`
                            : ''}>

                        ${money(p.remaining)}
                        ${persuasive
                            ? 'left each month'
                            : 'remaining after payment'}
                    </p>

                    ${persuasive ? `
                        <div class="bar"
                            role="img"
                            aria-label="${money(p.remaining)} remaining on a scale from $0 to ${money(availableBudget)}"
                            style="
                                height:16px;
                                min-height:16px;
                                background:#e4e8e5;
                                border-radius:6px;
                                overflow:hidden;
                                width:100%;
                            ">

                            <span style="
                                display:block;
                                height:100%;
                                width:${Math.max(0, Math.min(100, p.remaining / availableBudget * 100))}%;
                                background:${i < 2 ? '#D64545' : '#18734D'};
                                border-radius:6px;
                            "></span>
                        </div>

                        <div style="
                            display:flex;
                            justify-content:space-between;
                            font-size:11px;
                            color:#65736e;
                            width:100%;
                        ">
                            <span>$0</span>
                            <span>${money(availableBudget)}</span>
                        </div>
                    ` : ''}

                    <small>Total repayment</small>

                    <p class="total">
                        ${money(p.total)}
                    </p>

                    <small>
                        Total interest: ${money(p.interest)}
                    </small>

                    <button data-plan="${i}">
                        Select plan
                    </button>

                </article>
            `).join('')}

        </section>

        <section class="comparison">

            <h2>Compare repayment plans</h2>

            <p>
                Review the monthly and long-term costs of each repayment option.
            </p>

            <table>
                <thead>
                    <tr>
                        <th>Plan</th>
                        <th>Monthly</th>
                        <th>Total interest</th>
                        <th>Total paid</th>
                    </tr>
                </thead>

                <tbody>
                    ${plans.map(p => `
                        <tr>
                            <td>
                                ${p.name}<br>
                                <small>${p.years} years</small>
                            </td>

                            <td>${money(p.monthly)}</td>
                            <td>${money(p.interest)}</td>
                            <td>${money(p.total)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>

            <small>
                Based on a $30,000 loan at 6.5% fixed annual interest. Rounded estimates.
            </small>

        </section>

        <p class="footer">
            All plans have a fixed interest rate and no prepayment penalty. Illustrative estimates only.
        </p>

    `, persuasive ? 'persuasive' : '');

    app.querySelectorAll('[data-plan]').forEach(b => {
        b.onclick = () => finish(plans[Number(b.dataset.plan)]);
    });
}

function finish(plan) {
    show(`
        <section class="intro">

            <p class="eyebrow">STUDENT LOAN DECISION STUDY</p>

            <h1 tabindex="-1">Complete the questionnaire</h1>

            <p>
                Thank you for making your repayment decision. Please complete the short survey about your experience.
            </p>

            <div class="panel">
                <p>
                    Interface: <strong>${condition}</strong>
                </p>

                <p>
                    Selected plan:
                    <strong>${plan.name} (${plan.years} years)</strong>
                </p>
            </div>

            <p>
                Please use these details when answering the survey.
            </p>

            <a class="button primary"
                href="${survey}"
                target="_blank"
                rel="noopener noreferrer">
                Open survey
            </a>

        </section>
    `);
}

intro();
