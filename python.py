# arr = [1, 2, 3, 4, 5, 6]
# arr = (arr[1], arr[0], arr[3], arr[2], arr[5], arr[4])
# print(arr)

# n = input()
# n = (n[1]+n[0]+n[2:])
# print(n)

# def fun1():
#     print(10)
    
# w = "sun"
# d = "nig"
# if w == "sun":
#     if d == "nig":
#         print("yes")
#     else:
#         print("no")
# sub = "python"
# print(sub)

# n = "aaa"
# a = 25
# print(f"my name is {n},my age is {a}")

import random

# List of 5 predefined words
words = ["python", "apple", "computer", "coding", "intern"]

# Select a random word
word = random.choice(words)

guessed_letters = []
attempts = 6

print("===== HANGMAN GAME =====")
print("Guess the word one letter at a time.")

while attempts > 0:

    display_word = ""

    # Show guessed letters
    for letter in word:
        if letter in guessed_letters:
            display_word += letter + " "
        else:
            display_word += "_ "

    print("\nWord:", display_word)

    # Check win condition
    if "_" not in display_word:
        print("\n🎉 Congratulations! You guessed the word:", word)
        break

    guess = input("Enter a letter: ").lower()

    # Check if already guessed
    if guess in guessed_letters:
        print("You already guessed this letter.")
        continue

    guessed_letters.append(guess)

    # Check correct or wrong
    if guess in word:
        print("✅ Correct Guess!")
    else:
        attempts -= 1
        print("❌ Wrong Guess!")
        print("Remaining Attempts:", attempts)

# Lose condition
if attempts == 0:
    print("\n😢 Game Over!")
    print("The word was:", word)

