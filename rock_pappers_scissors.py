import random

xters = ['r', 'p', 's']
msgs = ['Pepper covers the Rock', 'Rock smashes the Scissers', 'Scissers cut the Pepper',
        'Do you want to continue with the game?\nyes(y) or no (n) ', 'Lets call it what it is, Chosing No to play is a Cowards choice!!!\n']

lets_play = input("Do you want to play:\nRock Pappers Scissers?\nyes (y) or no (n) ")

def letter_to_icon(letter):
    icon = ''
    if letter == 'r': icon = '👊'
    elif letter == 'p': icon = '📄'
    else: icon = '✂️'

    return icon


if lets_play[0].lower() == 'n':
    print(f'{msgs[4]}')
    quit()
elif lets_play[0].lower() != 'y':
    print(f'Come on now!, what does "{lets_play}" even mean')
else:
    print('Game on 😒😒😒\n')
    while True:
        choice = input('choose one of Rock Pappers Scissers ')[0].lower()
        machine_choice = random.randint(0, 2)
        continue_option = ''
        
        if xters[machine_choice] == choice:
            print(f'We both got {letter_to_icon(choice)}, game continues ...\n')
            continue
        elif xters[machine_choice] == 'p' and choice == 'r':
            print(f'{msgs[0]}\n{letter_to_icon(xters[machine_choice])}', f'> {letter_to_icon(choice)}\nyou lose\ngame continues until you win ...\n')
        elif xters[machine_choice] == 'p' and choice == 's':
            print(f'{msgs[2]}\n{letter_to_icon(xters[machine_choice])}', f'< {letter_to_icon(choice)}\nyou Win\n')
            continue_option = input(msgs[3])
            if continue_option[0].lower() == 'y':
                print('Game on 😒😒😒')
                continue
            elif continue_option[0].lower() == 'n':
                print(msgs[4])
                break
            else:
                print(f'Come on now!, what does {continue_option} even mean\nWe assune you mean\'t to continue\n')
                continue

        elif xters[machine_choice] == 'r' and choice == 's':
            print(f'{msgs[1]}\n{letter_to_icon(xters[machine_choice])}', f'> {letter_to_icon(choice)}\nyou lose\ngame continues until you win ...\n')
        elif xters[machine_choice] == 'r' and choice == 'p':
            print(f'{msgs[0]}\n{letter_to_icon(xters[machine_choice])}', f'< {letter_to_icon(choice)}\nyou Win\n')
            continue_option = input(msgs[3])
            if continue_option[0].lower() == 'y':
                continue
            elif continue_option[0].lower() == 'n':
                print(msgs[4])
                break
            else:
                print(f'Come on now!, what does {continue_option} even mean\nWe assune you mean\'t to continue\n')
                continue

        elif xters[machine_choice] == 's' and choice == 'p':
            print(f'{msgs[2]}\n{letter_to_icon(xters[machine_choice])}', f'> {letter_to_icon(choice)}\nyou lose\ngame continues until you win ...\n')
        elif xters[machine_choice] == 's' and choice == 'r':
            print(f'{msgs[1]}\n{letter_to_icon(xters[machine_choice])}', f'< {letter_to_icon(choice)}\nyou Win\n')
            continue_option = input(msgs[3])
            if continue_option[0].lower() == 'y':
                continue
            elif continue_option[0].lower() == 'n':
                print(msgs[4])
                break
            else:
                print(f'Come on now!, what does {continue_option} even mean\nWe assune you mean\'t to continue\n')
                continue

