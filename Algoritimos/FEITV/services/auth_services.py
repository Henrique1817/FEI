""" 
    O termo self é usado para referenciar o próprio objeto da classe, isto serve para acessar os atributos e métodos do objeto.
"""

import hashlib
from models.user import User
from repositories.user_repo import UserRepository

class AuthServices:
    # Serviços de autenticação, o serviço recebe o repositório pronto para ser usado
    def __init__(self, user_repo: UserRepository):
        self.user_repo = user_repo

    def _hash_password(self, password: str) -> str:
        """ Gera o hash da senha usando SHA-256 """
        return hashlib.sha256(password.encode()).hexdigest()
    
    def register(self, username: str, password: str) -> User:
        """ Registra um novo usuário """
        if not username or not password:
            raise ValueError("Username e senha são obrigatórios")
        
        if len(password) < 6:
            raise ValueError("A senha deve ter pelo menos 6 caracteres")
        
        existing_user = self.user_repo.get_user_by_username(username)
        if existing_user:
            raise ValueError("Usuário já existe")
        
        password_hash = self._hash_password(password)
        new_user = User(username=username, password_hash=password_hash, role='user')
        # Cria o usuário no banco de dados
        return self.user_repo.create_user(new_user)

    def login(self, username: str, password: str) -> User:
        """ Realiza o login do usuário """

        # Verifica se o usuário existe
        existing_user = self.user_repo.get_user_by_username(username)
        if not existing_user:
            raise ValueError("Usuário não encontrado")
        
        # Verifica se a senha está correta
        if existing_user.password_hash != self._hash_password(password):
            raise ValueError("Senha incorreta")
        
        # Retorna o usuário logado
        return existing_user

    def get_all_users(self):
        """ Retorna todos os usuários do sistema """
        try:
            return self.user_repo.get_all_users()
        except ValueError as e:
            raise ValueError(f"Erro ao buscar todos os usuários: {e}")
