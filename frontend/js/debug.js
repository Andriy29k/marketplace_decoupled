import { BASE_URL, apiFetch } from './api.js';

async function runDiagnostics() {
    console.log("Starting diagnostics with BASE_URL:", BASE_URL);

    try {
        const r1 = await fetch(`${BASE_URL}/products`);
        if(r1.ok) {
            updateStage('stage1', 'res1', 'log1', 'Connected', true, `Status: ${r1.status} (OK)\nURL: ${BASE_URL}/products`);
        } else {
            updateStage('stage1', 'res1', 'log1', 'Server Error', false, `Status: ${r1.status}\nCheck Nginx or Tomcat logs.`);
        }
    } catch (e) {
        updateStage('stage1', 'res1', 'log1', 'Offline', false, `Error: ${e.message}\nPossible: NSG (Firewall) blocks port or Nginx is down.`);
    }

    try {
        const r2 = await apiFetch('/products');
        const data = await r2.json();

        const user = data.user || data.principal;
        const isAuth = user && (user.email || user.username);

        updateStage('stage2', 'res2', 'log2',
            isAuth ? 'Authenticated' : 'Anonymous',
            isAuth,
            isAuth ? `User: ${JSON.stringify(user, null, 2)}` : "Session cookie (JSESSIONID) is missing or invalid."
        );
    } catch (e) {
        updateStage('stage2', 'res2', 'log2', 'Error', false, `Could not parse response: ${e.message}`);
    }

    try {
        const r3 = await apiFetch('/products');
        const data = await r3.json();

        const products = Array.isArray(data) ? data : (data.products || []);
        const hasProducts = products.length > 0;

        updateStage('stage3', 'res3', 'log3',
            hasProducts ? 'Data Found' : 'Empty/No Access',
            hasProducts,
            `Count: ${products.length} items found in DB.`
        );
    } catch (e) {
        updateStage('stage3', 'res3', 'log3', 'DB Error', false, `Backend reachable, but DB failed: ${e.message}`);
    }
}

function updateStage(cardId, resId, logId, text, isOk, log) {
    const card = document.getElementById(cardId);
    const res = document.getElementById(resId);
    const logEl = document.getElementById(logId);

    if (card) card.className = `stage-card ${isOk ? 'ok' : 'fail'}`;
    if (res) {
        res.className = `status-badge ${isOk ? 'bg-ok' : 'bg-fail'}`;
        res.innerText = text;
    }
    if (logEl) logEl.innerText = log;
}

window.runDiagnostics = runDiagnostics;

window.onload = runDiagnostics;