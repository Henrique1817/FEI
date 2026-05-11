""" Este script tem como objetivo gerar um usuário administrador para o sistema FEITV """

from services.auth_services import AuthServices
from repositories.user_repo import UserRepository
from utils.terminal import clear_terminal, pausar
