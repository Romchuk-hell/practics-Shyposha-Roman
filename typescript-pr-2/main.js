var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var _a;
function getAllWorkers() {
    return [
        { id: 1, name: 'Ігор', surname: 'Бойченко', available: false, salary: 1000 },
        { id: 2, name: 'Олексій', surname: 'Горбатюк', available: true, salary: 1500 },
        { id: 3, name: 'Тарас', surname: 'Литвин', available: true, salary: 1600 },
        { id: 4, name: 'Роман', surname: 'Шипоша', available: true, salary: 1300 }
    ];
}
function getWorkerByID(id) {
    return getAllWorkers().find(function (w) { return w.id === id; });
}
function PrintWorker(worker) {
    console.log("".concat(worker.name, " ").concat(worker.surname, " got salary ").concat(worker.salary));
}
var logPrize = function (msg) {
    console.log(msg);
};
logPrize('Перший виклик PrizeLogger');
function markPrize(msg) {
    logPrize("\u041F\u0440\u0438\u0437: ".concat(msg));
}
markPrize('Кращий працівник місяця');
var workers = getAllWorkers();
var worker2 = getWorkerByID(2);
if (worker2) {
    worker2.markPrize = logPrize;
    PrintWorker(worker2);
    (_a = worker2.markPrize) === null || _a === void 0 ? void 0 : _a.call(worker2, 'Премія за сумлінну працю');
}
var favoriteAuthor = {
    name: 'Стівен Кінг',
    email: 'stephen.king@example.com',
    numBooksPublished: 63,
};
var UniversityLibrarian = /** @class */ (function () {
    function UniversityLibrarian() {
    }
    UniversityLibrarian.prototype.assistCustomer = function (custName) {
        console.log("".concat(this.name, " is assisting ").concat(custName));
    };
    return UniversityLibrarian;
}());
var favoriteLibrarian = new UniversityLibrarian();
favoriteLibrarian.name = 'Ірина';
favoriteLibrarian.email = 'iryna.lib@example.com';
favoriteLibrarian.department = 'Науковий відділ';
favoriteLibrarian.assistCustomer('Олег');
var ReferenceItem = /** @class */ (function () {
    function ReferenceItem(title, year) {
        this.title = title;
        this.year = year;
        console.log('Creating a new ReferenceItem ...');
    }
    Object.defineProperty(ReferenceItem.prototype, "publisher", {
        // 2.5.4.a – геттер publisher
        get: function () {
            return this._publisher.toUpperCase();
        },
        set: function (newPublisher) {
            this._publisher = newPublisher;
        },
        enumerable: false,
        configurable: true
    });
    ReferenceItem.prototype.printItem = function () {
        console.log("".concat(this.title, " was published in ").concat(this.year));
        console.log("Department: ".concat(ReferenceItem.department));
    };
    ReferenceItem.department = 'Бібліотечний відділ';
    return ReferenceItem;
}());
var Encyclopedia = /** @class */ (function (_super) {
    __extends(Encyclopedia, _super);
    function Encyclopedia(title, year, edition) {
        var _this = _super.call(this, title, year) || this;
        _this.edition = edition;
        return _this;
    }
    Encyclopedia.prototype.printItem = function () {
        _super.prototype.printItem.call(this);
        console.log("Edition: ".concat(this.edition, " (").concat(this.year, ")"));
    };
    Encyclopedia.prototype.printCitation = function () {
        console.log("".concat(this.title, " - ").concat(this.year));
    };
    return Encyclopedia;
}(ReferenceItem));
var refBook = new Encyclopedia('Світова енциклопедія', 2023, 3);
refBook.publisher = 'Видавництво "Світ Знань"';
console.log(refBook.publisher);
refBook.printItem();
refBook.printCitation();
var catalogLocation;
catalogLocation = [42, 'Бібліотека на третьому поверсі'];
console.log("\u041A\u0430\u0442\u0430\u043B\u043E\u0433 #".concat(catalogLocation[0], " \u0437\u043D\u0430\u0445\u043E\u0434\u0438\u0442\u044C\u0441\u044F \u0443: ").concat(catalogLocation[1]));
