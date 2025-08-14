const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

(async () => {
 
  const genRes = await fetch('http://localhost:5000/generate-emails', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userInput: 'Test' })
  });
  console.log('Test 1 - JSON Output:', genRes.headers.get('content-type').includes('application/json') ? 'Pass' : 'Fail');


  const sendRes = await fetch('http://localhost:5000/send-mass-emails', { method: 'POST' });
  console.log('Test 2 - Missing Data Status:', sendRes.status === 400 ? 'Pass' : 'Fail');


  const rootRes = await fetch('http://localhost:5000/');
  console.log('Test 3 - Root Serving:', rootRes.status === 200 ? 'Pass' : 'Fail');
})();