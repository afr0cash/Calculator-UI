// Calculator App - Day 12
class Calculator {
    constructor() {
        this.currentInput = '0';
        this.previousInput = '';
        this.operator = '';
        this.waitingForOperand = false;
        this.history = '';
        
        this.currentDisplay = document.getElementById('current');
        this.historyDisplay = document.getElementById('history');
        
        this.initializeEventListeners();
        this.updateDisplay();
    }
    
    initializeEventListeners() {
        // Button click events
        document.querySelectorAll('.btn').forEach(button => {
            button.addEventListener('click', (e) => {
                this.handleButtonClick(e.target);
            });
        });
        
        // Keyboard events
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardInput(e);
        });
    }
    
    handleButtonClick(button) {
        this.addButtonPressEffect(button);
        
        const action = button.dataset.action;
        const number = button.dataset.number;
        
        if (number !== undefined) {
            this.inputNumber(number);
        } else if (action) {
            this.performAction(action);
        }
    }
    
    handleKeyboardInput(e) {
        e.preventDefault();
        
        // Numbers
        if (e.key >= '0' && e.key <= '9') {
            this.inputNumber(e.key);
        }
        // Decimal point
        else if (e.key === '.') {
            this.performAction('decimal');
        }
        // Operators
        else if (e.key === '+') {
            this.performAction('add');
        }
        else if (e.key === '-') {
            this.performAction('subtract');
        }
        else if (e.key === '*') {
            this.performAction('multiply');
        }
        else if (e.key === '/') {
            this.performAction('divide');
        }
        // Equals
        else if (e.key === 'Enter' || e.key === '=') {
            this.performAction('equals');
        }
        // Clear
        else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
            this.performAction('clear');
        }
        // Backspace
        else if (e.key === 'Backspace') {
            this.backspace();
        }
    }
    
    addButtonPressEffect(button) {
        button.classList.add('pressed');
        setTimeout(() => {
            button.classList.remove('pressed');
        }, 100);
    }
    
    inputNumber(num) {
        if (this.waitingForOperand) {
            this.currentInput = num;
            this.waitingForOperand = false;
        } else {
            this.currentInput = this.currentInput === '0' ? num : this.currentInput + num;
        }
        this.updateDisplay();
    }
    
    performAction(action) {
        switch (action) {
            case 'clear':
                this.clear();
                break;
            case 'plus-minus':
                this.toggleSign();
                break;
            case 'percentage':
                this.percentage();
                break;
            case 'decimal':
                this.inputDecimal();
                break;
            case 'add':
            case 'subtract':
            case 'multiply':
            case 'divide':
                this.setOperator(action);
                break;
            case 'equals':
                this.calculate();
                break;
        }
    }
    
    clear() {
        this.currentInput = '0';
        this.previousInput = '';
        this.operator = '';
        this.waitingForOperand = false;
        this.history = '';
        this.updateDisplay();
    }
    
    toggleSign() {
        if (this.currentInput !== '0') {
            this.currentInput = this.currentInput.charAt(0) === '-' 
                ? this.currentInput.slice(1) 
                : '-' + this.currentInput;
        }
        this.updateDisplay();
    }
    
    percentage() {
        this.currentInput = (parseFloat(this.currentInput) / 100).toString();
        this.updateDisplay();
    }
    
    inputDecimal() {
        if (this.waitingForOperand) {
            this.currentInput = '0.';
            this.waitingForOperand = false;
        } else if (this.currentInput.indexOf('.') === -1) {
            this.currentInput += '.';
        }
        this.updateDisplay();
    }
    
    setOperator(nextOperator) {
        const inputValue = parseFloat(this.currentInput);
        
        if (this.previousInput === '') {
            this.previousInput = inputValue;
        } else if (this.operator) {
            const currentValue = this.previousInput || 0;
            const newValue = this.performCalculation(currentValue, inputValue, this.operator);
            
            this.currentInput = String(newValue);
            this.previousInput = newValue;
            this.updateDisplay();
        }
        
        this.waitingForOperand = true;
        this.operator = nextOperator;
        this.updateHistory();
    }
    
    calculate() {
        const inputValue = parseFloat(this.currentInput);
        
        if (this.previousInput !== '' && this.operator) {
            const newValue = this.performCalculation(this.previousInput, inputValue, this.operator);
            
            this.currentInput = String(newValue);
            this.previousInput = '';
            this.operator = '';
            this.waitingForOperand = true;
            this.history = '';
            this.updateDisplay();
        }
    }
    
    performCalculation(firstValue, secondValue, operator) {
        switch (operator) {
            case 'add':
                return firstValue + secondValue;
            case 'subtract':
                return firstValue - secondValue;
            case 'multiply':
                return firstValue * secondValue;
            case 'divide':
                if (secondValue === 0) {
                    this.showError('Cannot divide by zero');
                    return 0;
                }
                return firstValue / secondValue;
            default:
                return secondValue;
        }
    }
    
    backspace() {
        if (this.currentInput.length > 1) {
            this.currentInput = this.currentInput.slice(0, -1);
        } else {
            this.currentInput = '0';
        }
        this.updateDisplay();
    }
    
    showError(message) {
        this.currentInput = message;
        this.currentDisplay.classList.add('error');
        setTimeout(() => {
            this.currentDisplay.classList.remove('error');
            this.currentInput = '0';
            this.updateDisplay();
        }, 2000);
    }
    
    updateHistory() {
        if (this.operator && this.previousInput !== '') {
            const operatorSymbol = this.getOperatorSymbol(this.operator);
            this.history = `${this.previousInput} ${operatorSymbol}`;
        } else {
            this.history = '';
        }
        this.historyDisplay.textContent = this.history;
    }
    
    getOperatorSymbol(operator) {
        const symbols = {
            'add': '+',
            'subtract': '−',
            'multiply': '×',
            'divide': '÷'
        };
        return symbols[operator] || operator;
    }
    
    updateDisplay() {
        // Format the number for display
        let displayValue = this.currentInput;
        
        // Handle very large numbers
        if (displayValue.length > 12) {
            const num = parseFloat(displayValue);
            if (num > 999999999999) {
                displayValue = num.toExponential(6);
            }
        }
        
        // Remove trailing zeros and decimal point
        if (displayValue.includes('.')) {
            displayValue = displayValue.replace(/\.?0+$/, '');
        }
        
        this.currentDisplay.textContent = displayValue;
        
        // Adjust font size for large numbers
        this.currentDisplay.classList.remove('large', 'very-large');
        if (displayValue.length > 8) {
            this.currentDisplay.classList.add('large');
        }
        if (displayValue.length > 12) {
            this.currentDisplay.classList.add('very-large');
        }
    }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Calculator();
});
