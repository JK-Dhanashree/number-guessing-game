document.addEventListener('DOMContentLoaded', () => {
    class Node {
        constructor(value) {
            this.value = value;
            this.next = null;
        }
    }

    class LinkedList {
        constructor() {
            this.head = null;
            this.tail = null;
        }

        append(value) {
            const newNode = new Node(value);
            if (!this.head) {
                this.head = newNode;
                this.tail = newNode;
            } else {
                this.tail.next = newNode;
                this.tail = newNode;
            }
        }

        printList() {
            let current = this.head;
            const values = [];
            while (current) {
                values.push(current.value);
                current = current.next;
            }
            return values;
        }
    }

    const randomNumber = Math.floor(Math.random() * 100) + 1;
    console.log(randomNumber);
    let numGuesses = 0;
    const guessesList = new LinkedList(); // Create a linked list to track guesses

    const guessInput = document.getElementById('guess');
    const submitGuessBtn = document.getElementById('submitGuess');
    const messageEl = document.getElementById('message');
    const numGuessesEl = document.getElementById('numGuesses');

    submitGuessBtn.addEventListener('click', () => {
        const userGuess = Number(guessInput.value);
        numGuesses++;
        numGuessesEl.textContent = numGuesses;

        guessesList.append(userGuess); // Add the guess to the linked list
        
        // Print all guesses in the console
        console.log('All guesses:', guessesList.printList());

        if (userGuess === randomNumber) {
            messageEl.textContent = 'Congratulations! You guessed the correct number!';
            messageEl.style.color = 'green';
            submitGuessBtn.disabled = true;
        } else if (userGuess < randomNumber) {
            messageEl.textContent = 'Too low! Try again.';
            messageEl.style.color = 'red';
        } else if (userGuess > randomNumber) {
            messageEl.textContent = 'Too high! Try again.';
            messageEl.style.color = 'red';
        }
    });
});
