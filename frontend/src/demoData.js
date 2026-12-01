const student = { id: 'GCIT-24017', name: 'Tenzin Dorji', email: 'student@example.com', phone: '', role: 'student' };
const officer = { id: 'SSO-01', name: 'Karma Wangchuk', email: 'sso@example.com', phone: '', role: 'sso' };
const demoAccounts = { student, sso: officer };
const people = [student, officer, ...['Sonam Wangmo', 'Karma Phuntsho', 'Pema Choden'].map((name, i) => ({
  name, id: 'GCIT-2402' + i, email: '', phone: '', role: 'student'
}))];
function dateInput(date = new Date()) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}
function sample(id, person, type, status, hours, reason) {
  return { id, person, type, status, reason, destination: 'Thimphu', transport: 'Taxi',
    start: dateInput(new Date(Date.now() - 86400000)), end: dateInput(new Date(Date.now() + hours * 3600000)),
    created: new Date().toISOString() };
}
const initial = { people, requests: [
  sample('SL-1001', student.id, 'Leave', 'Pending', 24, 'Family function'),
  sample('SL-1002', people[2].id, 'Outing', 'Approved', 5, 'Town visit'),
  sample('SL-1003', people[3].id, 'Outing', 'Approved', -3, 'Shopping'),
  sample('SL-1004', people[4].id, 'Leave', 'Pending', 48, 'Medical appointment'),
  sample('SL-1005', student.id, 'Outing', 'Returned', -2, 'Town visit')
], audit: [], read: [], preferences: {} };

export {initial};
