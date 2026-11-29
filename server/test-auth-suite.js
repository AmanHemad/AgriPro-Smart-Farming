const BASE_URL = 'http://localhost:5000/api/v1';

async function makeRequest(method, path, body = null, token = null) {
  const headers = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const options = {
    method,
    headers,
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const res = await fetch(`${BASE_URL}${path}`, options);
  let data = null;
  try {
    data = await res.json();
  } catch (e) {
    data = null;
  }

  return { status: res.status, body: data };
}

async function runTestSuite() {
  console.log('====================================================');
  console.log('   AGRIPRO PHASE 2 AUTHENTICATION & RBAC TEST SUITE  ');
  console.log('   Live HTTP Testing against Express & MongoDB Atlas ');
  console.log('====================================================\n');

  let passed = 0;
  let failed = 0;

  function assert(condition, testName, detail = '') {
    if (condition) {
      console.log(`  [PASS] ${testName}`);
      passed++;
    } else {
      console.error(`  [FAIL] ${testName} - Detail:`, detail);
      failed++;
    }
  }

  const timestamp = Date.now();
  const testFarmerEmail = `farmer_${timestamp}@testagripro.org`;
  const testAdminEmail = `admin_${timestamp}@testagripro.org`;
  const testPassword = 'Password123!';

  // Test 1: Invalid Registration (missing email & password)
  const t1 = await makeRequest('POST', '/auth/register', { name: 'Incomplete User' });
  assert(t1.status === 400 && t1.body?.status === 'fail', '1. Registration rejects missing email/password (HTTP 400)', JSON.stringify(t1.body));

  // Test 2: Short Password (< 6 chars)
  const t2 = await makeRequest('POST', '/auth/register', { name: 'Short Pass', email: 'short@test.com', password: '123' });
  assert(t2.status === 400, '2. Registration enforces password min length >= 6 (HTTP 400)', JSON.stringify(t2.body));

  // Test 3: Successful Farmer Registration
  const t3 = await makeRequest('POST', '/auth/register', {
    name: 'Ramesh Patel',
    email: testFarmerEmail,
    phoneNumber: '+91 9876543210',
    password: testPassword,
    state: 'Andhra Pradesh',
    district: 'Eluru',
    farmName: 'Ramesh Model Farm',
    totalAreaAcres: 4.2,
    soilType: 'Loamy',
    primaryCrop: 'Rice',
  });
  const farmerToken = t3.body?.data?.token;
  assert(
    t3.status === 201 && !!farmerToken && t3.body?.data?.user?.role === 'Farmer',
    '3. Farmer registration creates User + Farm and returns JWT (HTTP 201)',
    JSON.stringify(t3.body)
  );

  // Test 4: Duplicate Email Registration
  const t4 = await makeRequest('POST', '/auth/register', {
    name: 'Duplicate Ramesh',
    email: testFarmerEmail,
    password: testPassword,
  });
  assert(t4.status === 409 && t4.body?.status === 'fail', '4. Duplicate email registration rejected (HTTP 409)', JSON.stringify(t4.body));

  // Test 5: Successful Login
  const t5 = await makeRequest('POST', '/auth/login', {
    email: testFarmerEmail,
    password: testPassword,
  });
  assert(t5.status === 200 && !!t5.body?.data?.token, '5. Farmer login succeeds with valid credentials (HTTP 200)', JSON.stringify(t5.body));

  // Test 6: Login with Invalid Password
  const t6 = await makeRequest('POST', '/auth/login', {
    email: testFarmerEmail,
    password: 'WrongPassword999!',
  });
  assert(t6.status === 401 && t6.body?.status === 'fail', '6. Login rejects incorrect password (HTTP 401)', JSON.stringify(t6.body));

  // Test 7: Protected Route /auth/me WITHOUT Token
  const t7 = await makeRequest('GET', '/auth/me');
  assert(t7.status === 401, '7. Protected route rejects unauthenticated request (HTTP 401)', JSON.stringify(t7.body));

  // Test 8: Protected Route /auth/me WITH Valid Token
  const t8 = await makeRequest('GET', '/auth/me', null, farmerToken);
  assert(
    t8.status === 200 && t8.body?.data?.user?.email === testFarmerEmail,
    '8. Protected route resolves authenticated farmer profile (HTTP 200)',
    JSON.stringify(t8.body)
  );

  // Test 9: Role Restriction - Farmer attempting Admin endpoint
  const t9 = await makeRequest('GET', '/auth/admin/users', null, farmerToken);
  assert(
    t9.status === 403 && t9.body?.status === 'fail',
    '9. Role restriction: Farmer blocked from Admin-only endpoint (HTTP 403 Forbidden)',
    JSON.stringify(t9.body)
  );

  // Test 10: Admin Registration
  const t10 = await makeRequest('POST', '/auth/register', {
    name: 'Admin Supervisor',
    email: testAdminEmail,
    password: testPassword,
    role: 'Admin',
  });
  const adminToken = t10.body?.data?.token;
  assert(
    t10.status === 201 && t10.body?.data?.user?.role === 'Admin',
    '10. Admin registration assigns Admin role (HTTP 201)',
    JSON.stringify(t10.body)
  );

  // Test 11: Admin Accessing Admin-Only Endpoint
  const t11 = await makeRequest('GET', '/auth/admin/users', null, adminToken);
  assert(
    t11.status === 200 && Array.isArray(t11.body?.data?.users),
    '11. Role restriction: Admin authorized for Admin-only endpoint (HTTP 200)',
    JSON.stringify(t11.body)
  );

  // Test 12: Profile Update
  const t12 = await makeRequest('PATCH', '/auth/update-profile', {
    name: 'Ramesh Patel Updated',
    phoneNumber: '+91 9999988888',
    preferredLanguage: 'te',
  }, farmerToken);
  assert(
    t12.status === 200 && t12.body?.data?.user?.name === 'Ramesh Patel Updated' && t12.body?.data?.user?.preferredLanguage === 'te',
    '12. Profile update saves modified name and regional language (HTTP 200)',
    JSON.stringify(t12.body)
  );

  // Test 13: Farm Retrieval for Authenticated User
  const t13 = await makeRequest('GET', '/farms', null, farmerToken);
  assert(
    t13.status === 200 && Array.isArray(t13.body?.data?.farms) && t13.body?.data?.farms.length > 0,
    '13. Farm plot API returns user-owned farms from MongoDB (HTTP 200)',
    JSON.stringify(t13.body)
  );

  console.log('\n====================================================');
  console.log(`TEST RESULTS: ${passed} PASSED | ${failed} FAILED`);
  console.log('====================================================\n');

  process.exit(failed > 0 ? 1 : 0);
}

runTestSuite().catch((err) => {
  console.error('[Error] Test suite crashed:', err);
  process.exit(1);
});
