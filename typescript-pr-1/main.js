(function () {
    // 2. Enum категорій
    var Category;
    (function (Category) {
        Category[Category["BusinessAnalyst"] = 0] = "BusinessAnalyst";
        Category[Category["Developer"] = 1] = "Developer";
        Category[Category["Designer"] = 2] = "Designer";
        Category[Category["QA"] = 3] = "QA";
        Category[Category["ScrumMaster"] = 4] = "ScrumMaster";
    })(Category || (Category = {}));
    // 3. Функція getAllWorkers
    function getAllWorkers() {
        return [
            { id: 1, name: "Ігор", surname: "Бойченко", available: false, salary: 1000, category: Category.Developer },
            { id: 2, name: "Олексій", surname: "Горбатюк", available: true, salary: 1500, category: Category.QA },
            { id: 3, name: "Тарас", surname: "Литвин", available: true, salary: 1600, category: Category.Designer },
            { id: 4, name: "Роман", surname: "Шипоша", available: true, salary: 1300, category: Category.Developer } // Твій запис
        ];
    }
    // 4. Функція logFirstAvailable з for...of
    function logFirstAvailable(workers) {
        if (workers === void 0) { workers = getAllWorkers(); }
        var workerCount = workers.length;
        var firstAvailable;
        for (var _i = 0, workers_1 = workers; _i < workers_1.length; _i++) {
            var worker = workers_1[_i];
            if (worker.available) {
                firstAvailable = worker;
                break;
            }
        }
        if (firstAvailable) {
            console.log("\u041A\u0456\u043B\u044C\u043A\u0456\u0441\u0442\u044C \u043F\u0440\u0430\u0446\u0456\u0432\u043D\u0438\u043A\u0456\u0432: ".concat(workerCount, ". \u041F\u0435\u0440\u0448\u0438\u0439 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0438\u0439: ").concat(firstAvailable.name, " ").concat(firstAvailable.surname));
        }
        else {
            console.log("\u041A\u0456\u043B\u044C\u043A\u0456\u0441\u0442\u044C \u043F\u0440\u0430\u0446\u0456\u0432\u043D\u0438\u043A\u0456\u0432: ".concat(workerCount, ". \u041D\u0435\u043C\u0430\u0454 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0438\u0445 \u043F\u0440\u0430\u0446\u0456\u0432\u043D\u0438\u043A\u0456\u0432."));
        }
    }
    // 5. Функція getWorkersSurnamesByCategory
    function getWorkersSurnamesByCategory(category) {
        if (category === void 0) { category = Category.Designer; }
        return getAllWorkers()
            .filter(function (w) { return w.category === category; })
            .map(function (w) { return w.surname; });
    }
    // 6. Функція logWorkersNames
    function logWorkersNames(names) {
        names.forEach(function (name) { return console.log(name); });
    }
    // 7. Стрілочна функція getWorkerByID
    var getWorkerByID = function (id) {
        var worker = getAllWorkers().find(function (w) { return w.id === id; });
        return worker ? "".concat(worker.name, " ").concat(worker.surname, ", Salary: ").concat(worker.salary) : undefined;
    };
    // 8. Функція createCustomerID
    function createCustomerID(name, id) {
        return "*\u0412\u0430\u0448\u0435 \u0456\u043C\u2019\u044F*: ".concat(name, ", *\u043F\u043E\u0440\u044F\u0434\u043A\u043E\u0432\u0438\u0439 \u043D\u043E\u043C\u0435\u0440 \u0432 \u0441\u043F\u0438\u0441\u043A\u0443*: ").concat(id);
    }
    // 9. Змінна myID — виклик функції та виведення результату
    var myID = createCustomerID("Роман", 12);
    console.log(myID);
    // 10. Змінна idGenerator
    var idGenerator = createCustomerID;
    // 11. Функція createCustomer з необов’язковими параметрами
    function createCustomer(name, age, city) {
        console.log("\u0406\u043C\u2019\u044F: ".concat(name));
        if (age !== undefined)
            console.log("\u0412\u0456\u043A: ".concat(age));
        if (city !== undefined)
            console.log("\u041C\u0456\u0441\u0442\u043E: ".concat(city));
    }
    // 12. Функція checkoutWorkers
    function checkoutWorkers(customer, workerIDs) {
        console.log("Customer: ".concat(customer));
        return workerIDs
            .map(function (id) { return getAllWorkers().find(function (w) { return w.id === id && w.available; }); })
            .filter(function (w) { return Boolean(w); })
            .map(function (w) { return "".concat(w.name, " ").concat(w.surname); });
    }
    // 13. Змінна myWorkers
    var myWorkers = checkoutWorkers("Шипоша", [1, 2, 3, 4]); // прізвище замовника = твоє
    myWorkers.forEach(function (w) { return console.log(w); });
    // Запуск прикладів:
    logFirstAvailable();
    console.log(getWorkersSurnamesByCategory());
    console.log(getWorkerByID(4));
    console.log(idGenerator("Роман", 12));
    createCustomer("Роман", 18, "Харків");
})();
