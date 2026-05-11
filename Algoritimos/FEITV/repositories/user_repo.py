from infra.database import get_connection
from models.user import User

class UserRepository:
    """ Repositório de usuários """
    def __init__(self):
        self.table = "users"

    def create_user(self, user: User):
        """ Cria um novo usuário """
        connection = get_connection()
        cursor = connection.cursor()

        try: 
            # Verifica a conexão com o banco de dados
            if connection is None:
                raise ValueError("Conexão com o banco de dados não estabelecida")
            
            # Verifica se o usuário já existe
            if self.get_user_by_username(user.username):
                raise ValueError("Usuário já existe")
            
            # Cria o usuário
            cursor.execute(
                f"INSERT INTO {self.table} (username, password_hash, role) VALUES (?, ?, ?)",
                (user.username, user.password_hash, user.role)
            )
            connection.commit() # Salva as alterações no banco de dados
            return cursor.lastrowid # Retorna o ID do usuário criado
        except Exception as e:
            connection.rollback()
            raise ValueError(f"Erro ao criar usuário: {e}")
        finally:
            connection.close()

    def get_user_by_username(self, username: str):
        """ Busca um usuário pelo username e retorna um objeto User """
        connection = get_connection()
        cursor = connection.cursor()

        if connection is None:
            raise ValueError("Conexão com o banco de dados não estabelecida")

        try: 
            cursor.execute(
                f"SELECT id, username, password_hash, role FROM {self.table} WHERE username = ?",
                (username,)
            )
            row = cursor.fetchone() # Retorna uma tupla com os dados do usuário

            if row: 
                return User(id=row[0], username=row[1], password_hash=row[2], role=row[3])
            return None

        except Exception as e:
            connection.rollback()
            raise ValueError(f"Erro ao buscar usuário: {e}")
        
        finally:
            connection.close()

    def get_all_users(self):
        """ Retorna todos os usuários do sistema """
        connection = get_connection()
        cursor = connection.cursor()
        try:
            cursor.execute(
                f"SELECT id, username, password_hash, role FROM {self.table}"
            )
            rows = cursor.fetchall() # Retorna uma lista de tuplas com os dados dos usuários
            return [User(id=row[0], username=row[1], password_hash=row[2], role=row[3]) for row in rows]
        except Exception as e:
            connection.rollback()
            raise ValueError(f"Erro ao buscar todos os usuários: {e}")
        finally:
            connection.close()