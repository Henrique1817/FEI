import os

def clear_terminal():
    """ Limpa o terminal """
    os.system('cls' if os.name == 'nt' else 'clear')

def pausar():
    """ Pausa o terminal """
    input("\nPressione [Enter] para continuar...")