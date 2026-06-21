import random

print('Guess the number\nit\'s between 0 and 200')

the_num = random.randrange(0, 200)

guess = -1
tries = 1

while the_num != guess:
    guess = int(input('Select a number '))
    if guess == the_num:
        print(f'{guess} is the right answer')
    elif guess > the_num:
        print(f'{guess} is bigger than the number we want')
        tries += 1
    else:
        print(f'{guess} is smaller than the number we want')
        tries += 1

print(f'you tried {tries} times')