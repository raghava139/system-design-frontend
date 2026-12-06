# Browser Storage -- Frontend Interview Notes

## 1. Local Storage

### What is Local Storage?

A browser storage mechanism used to store key-value data persistently on
the user's device.

### How it works

``` javascript
// Store
localStorage.setItem('theme', 'dark');

// Read
const theme = localStorage.getItem('theme');

// Remove one key
localStorage.removeItem('theme');

// Remove all Local Storage entries for the current origin
localStorage.clear();
```

### Store objects

Local Storage stores values as strings. Use `JSON.stringify()` and
`JSON.parse()` for objects.

``` javascript
const user = { name: 'Raghav', role: 'Frontend Developer' };

localStorage.setItem('user', JSON.stringify(user));

const storedUser = JSON.parse(localStorage.getItem('user'));
```

### Key points

-   **Capacity:** Commonly around 5 MB per origin, but browser quotas
    vary.
-   **Scope:** Shared by tabs/windows using the same origin and browser
    profile.
-   **Origin:** Protocol + hostname + port (for example,
    `https://example.com:443`).
-   **Persistence:** Survives refreshes, tab closure and browser
    restarts until removed or browser storage is cleared/evicted.
-   **Performance:** Synchronous API; large or frequent operations can
    block the main thread.
-   **Data format:** String key-value pairs.
-   **Server requests:** Not automatically attached to HTTP requests.
-   **Security:** JavaScript can read it. An XSS vulnerability can
    expose stored data. Do not store sensitive information or
    authentication secrets in Local Storage.

### Multiple tabs and the `storage` event

All same-origin tabs in the same browser profile share Local Storage.
Opening more tabs does not create a separate quota or duplicate the
stored data.

When one tab changes Local Storage, other same-origin documents can
receive a `storage` event. The tab that made the change does not receive
its own event.

``` javascript
window.addEventListener('storage', (event) => {
  if (event.storageArea === localStorage && event.key === 'theme') {
    console.log('Old theme:', event.oldValue);
    console.log('New theme:', event.newValue);
    // Update this tab's UI/state here.
  }
});
```

The stored value changes for all tabs, but each tab's UI must respond to
the event (or otherwise re-read/update its state). UI does not
automatically re-render just because Local Storage changed.

### When to use

-   Theme and display preferences.
-   Non-sensitive UI preferences.
-   Small pieces of data that should persist across browser sessions.

### When not to use

-   Large datasets or frequent heavy reads/writes.
-   Sensitive data or authentication tokens.
-   Data that must be automatically sent with HTTP requests.

------------------------------------------------------------------------

## 2. Session Storage

### What is Session Storage?

A browser storage mechanism for key-value data scoped to a top-level
browsing context (usually a tab) and its page session.

### How it works

``` javascript
// Store
sessionStorage.setItem('step', '2');

// Read
const step = sessionStorage.getItem('step');

// Remove one key
sessionStorage.removeItem('step');

// Remove all entries for this tab's session storage area
sessionStorage.clear();
```

### Store objects

``` javascript
const formData = { name: 'Raghav', currentStep: 2 };

sessionStorage.setItem('formData', JSON.stringify(formData));

const storedFormData = JSON.parse(sessionStorage.getItem('formData'));
```

### Key points

-   **Capacity:** Commonly around 5 MB, but browser quotas vary.
-   **Scope:** Separate per top-level browsing context (usually per
    tab), and isolated by origin.
-   **Persistence:** Survives refreshes and same-tab navigation.
    Normally cleared when that tab's page session ends.
-   **Performance:** Synchronous API.
-   **Data format:** String key-value pairs.
-   **Server requests:** Not automatically attached to HTTP requests.
-   **Security:** JavaScript can read it; XSS can expose its contents.
    Do not treat it as secure storage.

### New tab vs duplicated tab

-   Opening a completely new tab and navigating to the same site
    normally creates a separate Session Storage area.
-   A duplicated tab may initially receive a copy of the original tab's
    Session Storage, depending on the browser's duplication behavior.
-   After duplication, the two tabs' Session Storage areas are
    independent. Changes in one do not update the other.
-   A page opened with an `opener` can initially receive a copy of the
    opener's Session Storage. Use `noopener` when that initial copy is
    not desired.

### `storage` event

The `storage` event also applies to Session Storage, but it is not
broadcast between independent tabs. It can fire in other same-origin
documents within the same top-level browsing context, such as iframes.

``` javascript
window.addEventListener('storage', (event) => {
  if (event.storageArea === sessionStorage) {
    console.log(event.key, event.oldValue, event.newValue);
  }
});
```

### When to use

-   Multi-step form progress for one tab.
-   Temporary tab-specific UI state.
-   Short-lived data that should not remain after the page session ends.

### When not to use

-   Data that must be shared between independent tabs.
-   Long-term persistence.
-   Large datasets or sensitive information.

------------------------------------------------------------------------

## 3. Cookies

### What are cookies?

Small name-value data items stored by the browser and associated with a
website. They are commonly used for session management, authentication
and preferences.

### How cookies work

A server can send a `Set-Cookie` response header. The browser stores the
cookie and automatically attaches applicable cookies to later HTTP
requests.

**Server to browser:**

``` http
Set-Cookie: sessionId=abc123; HttpOnly; Secure; SameSite=Lax; Path=/
```

**Browser to server:**

``` http
Cookie: sessionId=abc123
```

### Create a cookie from JavaScript

``` javascript
document.cookie = 'theme=dark; Path=/; Max-Age=3600; SameSite=Lax';
```

Read cookies visible to JavaScript:

``` javascript
console.log(document.cookie);
```

Delete a JavaScript-accessible cookie by setting it to expire:

``` javascript
document.cookie = 'theme=; Max-Age=0; Path=/; SameSite=Lax';
```

`document.cookie` cannot read or delete an `HttpOnly` cookie.

### Create and clear an authentication cookie with Express

``` javascript
// Login route
app.post('/login', (req, res) => {
  // Validate credentials and create/identify a server-side session.

  res.cookie('sessionId', 'abc123', {
    httpOnly: true,
    secure: true,       // Use HTTPS in production
    sameSite: 'lax',
    maxAge: 60 * 60 * 1000,
    path: '/'
  });

  res.json({ message: 'Login successful' });
});
```

The Express `res.cookie()` helper sets a `Set-Cookie` response header.
The browser stores the cookie; React does not need to manually store an
HttpOnly cookie.

Read the cookie on the server (with `cookie-parser`):

``` javascript
const cookieParser = require('cookie-parser');
app.use(cookieParser());

app.get('/profile', (req, res) => {
  const sessionId = req.cookies.sessionId;

  if (!sessionId) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  // Validate sessionId against the server-side session store.
  res.json({ name: 'Raghav' });
});
```

Clear an authentication cookie:

``` javascript
app.post('/logout', (req, res) => {
  // Invalidate the server-side session as well.

  res.clearCookie('sessionId', {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/'
  });

  res.json({ message: 'Logged out' });
});
```

When clearing a cookie, use matching `Path` and `Domain` scope settings
(if a Domain was originally set). Cookie deletion in the browser does
not replace invalidating the server-side session.

### React Fetch with cookies

For same-origin Fetch requests, applicable cookies are included by
default. For cross-origin requests, use `credentials: 'include'` and
configure the server's CORS response to allow the exact frontend origin
and credentials.

``` javascript
const response = await fetch('https://api.example.com/profile', {
  credentials: 'include'
});
```

For credentialed cross-origin requests, the server must return an
explicit allowed origin (not `*`) and
`Access-Control-Allow-Credentials: true`. Cookie `SameSite` and `Secure`
rules still apply.

### Cookie size and limits

-   **Typical per-cookie limit:** Approximately 4 KB (including the
    cookie name, value and relevant overhead/attributes, depending on
    browser implementation).
-   **Not a 4 KB per-domain total:** A domain can have multiple cookies.
-   Browsers also impose separate limits on cookie count and total
    cookie storage per domain/site. These limits vary by browser and may
    change.
-   Cookies are sent with matching requests, so large or numerous
    cookies add request overhead.

### Important cookie attributes

-   `HttpOnly`: Prevents JavaScript access through APIs such as
    `document.cookie`.
-   `Secure`: Sends the cookie only over secure HTTPS connections (with
    localhost-specific browser behavior).
-   `SameSite`: Controls when cookies are sent in cross-site contexts
    (`Strict`, `Lax`, `None`).
-   `Expires` / `Max-Age`: Controls cookie lifetime.
-   `Path` / `Domain`: Controls the requests/hosts to which the cookie
    applies.

### Security notes

-   Prefer `HttpOnly`, `Secure` and an appropriate `SameSite` setting
    for authentication cookies.
-   Protect state-changing requests against CSRF; `SameSite` is useful
    but should not be treated as the only possible defense.
-   Use HTTPS.
-   Store an opaque session identifier in the cookie and validate it on
    the server; do not trust a client-provided value without validation.
-   `HttpOnly` reduces JavaScript theft of the cookie, but does not
    prevent XSS from performing actions as the user.

### When to use

-   Server-managed login sessions.
-   Authentication/session identifiers.
-   Preferences that need to accompany applicable requests.

### When not to use

-   Large application datasets.
-   Large client-side state.
-   Data that does not need to be sent with matching HTTP requests.

### `Clear-Site-Data` header

A server can ask a browser to clear supported categories of data for the
response origin:

``` javascript
res.setHeader('Clear-Site-Data', '"cookies", "storage", "cache"');
```

This is a broad browser-clearing instruction, not a way to remove only
one 4 KB cookie. Use it carefully; it can affect other application data
for that origin, and browser support/scope should be checked.

------------------------------------------------------------------------

## 4. IndexedDB

### What is IndexedDB?

A browser-based, asynchronous NoSQL database for storing larger amounts
of structured data on the user's device.

### Main concepts

-   **Database:** Container for object stores.
-   **Object store:** Similar to a table; stores records.
-   **Key / key path:** Identifies a record.
-   **Index:** Supports efficient lookup by a property.
-   **Transaction:** Groups database operations.
-   **Version:** Used to evolve the database schema.

### Open or create a database

``` javascript
const request = indexedDB.open('CompanyDB', 1);

request.onupgradeneeded = (event) => {
  const db = event.target.result;

  if (!db.objectStoreNames.contains('employees')) {
    const store = db.createObjectStore('employees', {
      keyPath: 'id',
      autoIncrement: true
    });

    store.createIndex('byName', 'name', { unique: false });
  }
};

request.onsuccess = (event) => {
  const db = event.target.result;
  console.log('Database opened:', db);
};

request.onerror = (event) => {
  console.error('Database error:', event.target.error);
};
```

`onupgradeneeded` runs when the database is first created or when its
version is increased. Schema changes such as creating object stores and
indexes belong there.

### Add a record (CREATE)

``` javascript
function addEmployee(db, employee) {
  const transaction = db.transaction('employees', 'readwrite');
  const store = transaction.objectStore('employees');

  store.add(employee);

  transaction.oncomplete = () => {
    console.log('Employee added');
  };

  transaction.onerror = () => {
    console.error('Add failed:', transaction.error);
  };
}

// Example
addEmployee(db, {
  name: 'Raghav',
  role: 'React Developer',
  salary: 90000
});
```

### Read all records (READ)

``` javascript
function getEmployees(db) {
  const transaction = db.transaction('employees', 'readonly');
  const store = transaction.objectStore('employees');
  const request = store.getAll();

  request.onsuccess = () => {
    console.log(request.result);
  };

  request.onerror = () => {
    console.error('Read failed:', request.error);
  };
}
```

### Read one record

``` javascript
function getEmployee(db, id) {
  const transaction = db.transaction('employees', 'readonly');
  const request = transaction.objectStore('employees').get(id);

  request.onsuccess = () => {
    console.log(request.result);
  };
}
```

### Update a record (UPDATE)

``` javascript
function updateEmployee(db, employee) {
  const transaction = db.transaction('employees', 'readwrite');
  const store = transaction.objectStore('employees');

  store.put(employee);

  transaction.oncomplete = () => {
    console.log('Employee saved');
  };
}

// Existing record with id 1 is updated.
updateEmployee(db, {
  id: 1,
  name: 'Raghav',
  role: 'Senior React Developer',
  salary: 120000
});
```

`put()` adds a record if the key does not exist or replaces the record
with that key. `add()` is for inserting and fails if the key already
exists.

### Delete one record

``` javascript
function deleteEmployee(db, id) {
  const transaction = db.transaction('employees', 'readwrite');
  transaction.objectStore('employees').delete(id);

  transaction.oncomplete = () => {
    console.log('Employee deleted');
  };
}
```

### Clear an object store

``` javascript
function clearEmployees(db) {
  const transaction = db.transaction('employees', 'readwrite');
  transaction.objectStore('employees').clear();
}
```

### Transactions

``` javascript
const transaction = db.transaction('employees', 'readwrite');
const store = transaction.objectStore('employees');

store.add({
  name: 'Raghav',
  role: 'React Developer',
  salary: 90000
});

transaction.oncomplete = () => {
  console.log('Transaction committed');
};

transaction.onerror = () => {
  console.error('Transaction failed:', transaction.error);
};

transaction.onabort = () => {
  console.error('Transaction aborted');
};
```

A transaction commits its changes when its operations complete
successfully. If it aborts, its changes are rolled back. Keep
transactions short; do not wait for unrelated asynchronous work (such as
network requests) inside an active transaction.

### Key points

-   **Capacity:** Much larger than Web Storage, but quota depends on
    browser, device storage and browser policies. It is not an unlimited
    fixed amount.
-   **Performance:** Asynchronous API; database work does not use the
    synchronous Web Storage API pattern.
-   **Persistence:** Usually survives refreshes and browser restarts,
    but browser eviction and user clearing are possible.
-   **Data:** Supports structured-clone-compatible values, including
    objects, arrays, blobs and files.
-   **Indexes:** Can query records efficiently using indexed properties.
-   **Transactions:** Supports `readonly` and `readwrite` transactions.
-   **Security:** Same-origin policy applies; JavaScript can access the
    database, so XSS can expose data. Do not treat IndexedDB as
    encrypted or as a secure vault.

### When to use

-   Offline-first applications.
-   Large structured client-side datasets.
-   Cached API data.
-   Files, images and other blobs.
-   Applications that need local persistence and later synchronization.

### When not to use

-   Simple preferences (Local Storage may be enough).
-   Small temporary tab-specific values (Session Storage may be enough).
-   Server-shared or authoritative data (use a backend database).

------------------------------------------------------------------------


---

## 5. Dexie.js – A Simpler Way to Use IndexedDB

### What is Dexie.js?
Dexie.js is a JavaScript library that provides a simpler, Promise-based API on top of the browser's native IndexedDB. It is not a separate database; it uses IndexedDB underneath.

### Why use Dexie.js?
- Reduces the boilerplate required by native IndexedDB.
- Provides Promise-based APIs using `async` / `await`.
- Makes CRUD operations and queries easier to write.
- Supports transactions, indexes and reactive queries with `liveQuery()`.

### Install
```bash
npm install dexie
```

### Create a database
```javascript
import Dexie from 'dexie';

const db = new Dexie('CompanyDB');

db.version(1).stores({
  // ++id = auto-incrementing primary key
  // name and role = indexed fields
  employees: '++id, name, role'
});
```

### CRUD operations

```javascript
// CREATE
const employeeId = await db.employees.add({
  name: 'Raghav',
  role: 'React Developer',
  salary: 90000
});

// READ all employees
const employees = await db.employees.toArray();

// READ one employee by primary key
const employee = await db.employees.get(employeeId);

// UPDATE
await db.employees.update(employeeId, {
  role: 'Senior React Developer'
});

// DELETE
await db.employees.delete(employeeId);
```

### Query using an index
```javascript
// Find employees whose role is React Developer
const reactDevelopers = await db.employees
  .where('role')
  .equals('React Developer')
  .toArray();
```

The field must be indexed in the database schema to use it efficiently with this kind of indexed query.

### Transactions
```javascript
await db.transaction('rw', db.employees, async () => {
  await db.employees.add({
    name: 'Priya',
    role: 'UI Developer',
    salary: 80000
  });

  await db.employees.add({
    name: 'Rahul',
    role: 'Backend Developer',
    salary: 85000
  });
});
```

If an operation inside the transaction fails, Dexie aborts the transaction and rolls back its changes.

### Reactive queries with liveQuery()
```javascript
import { liveQuery } from 'dexie';

const subscription = liveQuery(() =>
  db.employees.toArray()
).subscribe({
  next: (employees) => {
    console.log('Employees updated:', employees);
  },
  error: (error) => {
    console.error(error);
  }
});

// Stop listening when no longer needed
subscription.unsubscribe();
```

`liveQuery()` observes the query and emits updated results when relevant IndexedDB data changes. In React, Dexie also provides `useLiveQuery()` through the `dexie-react-hooks` package.

### Native IndexedDB vs Dexie.js

| Feature | Native IndexedDB | Dexie.js |
|---|---|---|
| What it is | Browser database API | Library built on IndexedDB |
| API style | Event-based | Promise-based |
| CRUD | More boilerplate | Simpler methods |
| Queries | Object stores, indexes and cursors | Convenient query API |
| Transactions | Native transaction API | Simplified transaction API |
| Storage engine | IndexedDB | IndexedDB |

### When to use Dexie.js
- When an application needs IndexedDB but you want a cleaner developer experience.
- Offline-first applications.
- Applications that store structured data locally.
- React applications that need reactive IndexedDB queries.

### Interview takeaway
Dexie.js is a wrapper around native IndexedDB. It does not replace the browser database; it simplifies database creation, CRUD operations, queries and transactions with a Promise-based API.

**Learning order:** Understand native IndexedDB concepts first, then use Dexie.js to build applications more efficiently.

Official documentation: https://dexie.org/

---

## 6. Quick comparison


  ------------------------------------------------------------------------------------
  Feature         Local Storage  Session        Cookies             IndexedDB
                                 Storage                            
  --------------- -------------- -------------- ------------------- ------------------
  Main purpose    Persistent     Tab-session    Request/session     Larger structured
                  small          key-value data metadata            client-side data
                  key-value data                                    

  Typical         Around 5 MB;   Around 5 MB;   Around 4 KB per     Browser quota;
  capacity        varies         varies         cookie              much larger

  API style       Synchronous    Synchronous    `document.cookie`   Asynchronous
                                                is synchronous      

  Data format     Strings        Strings        Name-value strings  Structured-clone
                                                                    values

  Survives        Yes            Yes            Yes, subject to     Yes
  refresh                                       expiry              

  Survives tab    Yes            Normally no    Depends on cookie   Yes
  close                                         lifetime            

  Shared across   Yes            No, generally  Usually, subject to Yes, same-origin
  same-origin                    per tab        cookie scope        database
  tabs                           session                            

  Automatically   No             No             Yes, when           No
  sent to server                                applicable          

  Transactions    No             No             No                  Yes

  Best for        Preferences    Temporary tab  Server-managed      Offline and
                                 state          sessions            structured data
  ------------------------------------------------------------------------------------

## 6. Interview revision -- remember these distinctions

1.  **Local Storage:** Persistent, synchronous, string-only storage
    shared across same-origin tabs.
2.  **Session Storage:** Synchronous, string-only storage scoped to a
    tab's page session.
3.  **Cookies:** Small name-value data sent automatically with
    applicable HTTP requests; can be configured with `HttpOnly`,
    `Secure` and `SameSite`.
4.  **IndexedDB:** Asynchronous browser database for larger structured
    data, indexes and transactions.
5.  **Same-origin policy:** These browser storage mechanisms are
    isolated by origin; an origin consists of protocol, hostname and
    port.
6.  **XSS:** JavaScript-accessible storage (Local Storage, Session
    Storage and IndexedDB) can be exposed by XSS. `HttpOnly` prevents
    JavaScript from reading a cookie, but does not by itself prevent all
    XSS or CSRF risks.

## 8. Practice checklist

-   [ ] Implement Local Storage theme persistence.
-   [ ] Listen for Local Storage changes across tabs using the `storage`
    event.
-   [ ] Implement a multi-step form using Session Storage.
-   [ ] Explain new-tab and duplicated-tab Session Storage behavior.
-   [ ] Build a login/logout flow using an HttpOnly cookie.
-   [ ] Explain `Set-Cookie`, `Cookie`, `res.cookie()` and
    `res.clearCookie()`.
-   [ ] Build IndexedDB CRUD operations.
-   [ ] Explain object stores, indexes, transactions and
    `onupgradeneeded`.


  ------------------------------------------------------------------------------------
  Feature         Local Storage  Session        Cookies             IndexedDB
                                 Storage                            
  --------------- -------------- -------------- ------------------- ------------------
  Main purpose    Persistent     Tab-session    Request/session     Larger structured
                  small          key-value data metadata            client-side data
                  key-value data                                    

  Typical         Around 5 MB;   Around 5 MB;   Around 4 KB per     Browser quota;
  capacity        varies         varies         cookie              much larger

  API style       Synchronous    Synchronous    `document.cookie`   Asynchronous
                                                is synchronous      

  Data format     Strings        Strings        Name-value strings  Structured-clone
                                                                    values

  Survives        Yes            Yes            Yes, subject to     Yes
  refresh                                       expiry              

  Survives tab    Yes            Normally no    Depends on cookie   Yes
  close                                         lifetime            

  Shared across   Yes            No, generally  Usually, subject to Yes, same-origin
  same-origin                    per tab        cookie scope        database
  tabs                           session                            

  Automatically   No             No             Yes, when           No
  sent to server                                applicable          

  Transactions    No             No             No                  Yes

  Best for        Preferences    Temporary tab  Server-managed      Offline and
                                 state          sessions            structured data
  ------------------------------------------------------------------------------------

## 6. Interview revision -- remember these distinctions

1.  **Local Storage:** Persistent, synchronous, string-only storage
    shared across same-origin tabs.
2.  **Session Storage:** Synchronous, string-only storage scoped to a
    tab's page session.
3.  **Cookies:** Small name-value data sent automatically with
    applicable HTTP requests; can be configured with `HttpOnly`,
    `Secure` and `SameSite`.
4.  **IndexedDB:** Asynchronous browser database for larger structured
    data, indexes and transactions.
5.  **Same-origin policy:** These browser storage mechanisms are
    isolated by origin; an origin consists of protocol, hostname and
    port.
6.  **XSS:** JavaScript-accessible storage (Local Storage, Session
    Storage and IndexedDB) can be exposed by XSS. `HttpOnly` prevents
    JavaScript from reading a cookie, but does not by itself prevent all
    XSS or CSRF risks.

## 8. Practice checklist

-   [ ] Implement Local Storage theme persistence.
-   [ ] Listen for Local Storage changes across tabs using the `storage`
    event.
-   [ ] Implement a multi-step form using Session Storage.
-   [ ] Explain new-tab and duplicated-tab Session Storage behavior.
-   [ ] Build a login/logout flow using an HttpOnly cookie.
-   [ ] Explain `Set-Cookie`, `Cookie`, `res.cookie()` and
    `res.clearCookie()`.
-   [ ] Build IndexedDB CRUD operations.
-   [ ] Explain object stores, indexes, transactions and
    `onupgradeneeded`.
