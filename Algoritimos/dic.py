""" Escreva uma funcao chamada procuraChave que encontre todas as
chaves, em um dicionario, que estao associadas a um valor
específico.
A funçao recebera o dicionario e o valor a procurar como seus
únicos parâmetros.
A função retornará uma lista (possivelmente vazia) de chaves
associadas ao valor fornecido.
Faça um programa principal que mostra o funcionamento da
função.
Seu programa principal deve criar um dicionário e mostrar que
a funçao procuraChave funciona corretamente quando retorna
várias chaves, uma única chave ou nenhuma chave. """

def procuraChave(dicionario, valor):
    lista_chaves = [] #cria lista vazia
    for chaves, valor in dicionario.items():
        if valor == valor:
            lista_chaves.append(chaves) #adiciona a tupla na lista
    print(f"As chaves associadas ao valor {valor} sao: {lista_chaves}")
    return lista_chaves

teste_dic = {1:"a", 2:"b", 3:"a", 4:"a", 5:"b", 6:"a"}
procuraChave(teste_dic, "a")