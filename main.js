class CoffeeModule {
    static instance;

    constructor() {
        if (CoffeeModule.instance) {
            return CoffeeModule.instance;
        }
        this.orders = [];
        CoffeeModule.instance = this;
    }

    addOrder(order) {
        this.orders.push(order);
        return order;
    }

    getOrders() {
        return this.orders;
    }

    clearOrders() {
        this.orders = [];
    }
}

function logDecorator(fn, contextName = '') {
    return function (...args) {
        console.log(`[LOG] ${contextName || fn.name} викликано з аргументами:`, args);
        const result = fn.apply(this, args);
        console.log(`[LOG] Результат:`, result);
        return result;
    };
}

const coffeeModule = new CoffeeModule();
coffeeModule.addOrder = logDecorator(coffeeModule.addOrder.bind(coffeeModule), 'addOrder');

const oldPrinter = {
    printOld(text) {
        console.log(`[Old Printer]: ${text}`);
    }
};

class PrinterAdapter {
    constructor(oldPrinter) {
        this.oldPrinter = oldPrinter;
    }
    print(text) {
        this.oldPrinter.printOld(text);
    }
}

const printer = new PrinterAdapter(oldPrinter);

const CoffeeFactory = {
    createCoffee(type, size) {
        let coffee;
        switch (type) {
            case 'espresso':
                coffee = { type: 'espresso', size };
                break;
            case 'latte':
                coffee = { type: 'latte', size };
                break;
            default:
                throw new Error('Unknown coffee type');
        }
        coffeeModule.addOrder(coffee);
        return coffee;
    }
};

const espresso = CoffeeFactory.createCoffee('espresso', 'small');
const latte = CoffeeFactory.createCoffee('latte', 'large');

console.log('Всі замовлення у CoffeeModule:', coffeeModule.getOrders());

coffeeModule.getOrders().forEach(order => {
    printer.print(`Замовлення: ${order.type}, розмір: ${order.size}`);
});

function addMilk(coffee) {
    return { ...coffee, topping: 'milk' };
}

function addCinnamon(coffee) {
    return { ...coffee, topping: 'cinnamon' };
}

const espressoWithMilk = addMilk({ type: 'espresso', size: 'medium' });
coffeeModule.addOrder(espressoWithMilk);

console.log('Оновлені замовлення:', coffeeModule.getOrders());
