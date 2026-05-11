""" 
    Arquitetura do banco de dados em SQLite3 do Projeto FEITV (Python em CMD)
"""

import sqlite3 # SQLite3 é um banco de dados leve 
import os # OS nos permite verificar se o arquivo de banco de dados existe por exemplo

DB_PATH = os.path.join(os.path.dirname(__file__), '..', 'data', 'app_database.db')

def get_connection():
    """ Retorna uma conexão com o banco de dados """
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True) # Verifica se o diretório existe e cria se não existir

    # Cria a conexão com o banco de dados
    connection = sqlite3.connect(DB_PATH)

    # Habilita o controle de chaves estrangeiras
    connection.execute("PRAGMA foreign_keys = ON")
    # Define o modo de journaling do banco de dados
    connection.execute("PRAGMA journal_mode = WAL")
    # Define o sincronismo do banco de dados
    connection.execute("PRAGMA synchronous = NORMAL")

    return connection

def setup_database():
    """ Configura o banco de dados
        Cria as tabelas e os índices necessários caso não existam
    """

    connection = get_connection()
    cursor = connection.cursor() # Cursor é um objeto que permite executar comandos SQL

    # Tabela de usuários
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL
        )
    """)

    # Migração da coluna passawor_hash para password_hash
    # cursor.execute("PRAGMA table_info(users)")
    # user_columns = [row[1] for row in cursor.fetchall()]
    # if "password_hash" not in user_columns and "passawor_hash" in user_columns:
    #     cursor.execute("ALTER TABLE users RENAME COLUMN passawor_hash TO password_hash")
    # print("Coluna passawor_hash renomeada para password_hash com sucesso!")

    # Migração para o incremento da coula role para o usuário
    # cursor.execute("PRAGMA table_info(users)") # Verifica as colunas da tabela users
    # user_columns = [row[1] for row in cursor.fetchall()] # Retorna uma lista com os nomes das colunas
    # if "role" not in user_columns:
    #     cursor.execute("ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'user' CHECK(role IN ('user', 'admin'))")
    #     print("Coluna role adicionada com sucesso!")

    # Migração para alterar o role do usuário com o id 1 para 'admin'

    cursor.execute("UPDATE users SET role = 'admin' WHERE id = 1")
    print("Role do usuário com o id 1 alterada para 'admin' com sucesso!")

    # Tabela de Videos (Vídeos do YouTube linkados no arquivo TXT)
    cursor.execute(""" 
        CREATE TABLE IF NOT EXISTS videos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            txt_reference_line INTEGER NOT NULL
        )
    """)

    # Tabela de playlists
    cursor.execute(""" 
        CREATE TABLE IF NOT EXISTS playlists (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            user_id INTEGER NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    """)

    # Tabela de vídeos em playlists
    cursor.execute(""" 
        CREATE TABLE IF NOT EXISTS videos_playlists (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            video_id INTEGER NOT NULL,
            playlist_id INTEGER NOT NULL,
            FOREIGN KEY (video_id) REFERENCES videos (id),
            FOREIGN KEY (playlist_id) REFERENCES playlists (id)
        )
    """)

    # Tabela de likes/dislikes
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS likes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            video_id INTEGER NOT NULL,
            type TEXT NOT NULL CHECK(type IN ('like', 'dislike')),
            FOREIGN KEY (user_id) REFERENCES users (id),
            FOREIGN KEY (video_id) REFERENCES videos (id),
            UNIQUE(user_id, video_id)
        )
    """)

    # Cria os índices
    cursor.execute("CREATE INDEX IF NOT EXISTS idx_video_id ON videos (id)")
    cursor.execute("CREATE INDEX IF NOT EXISTS idx_playlist_user_id ON playlists (user_id)")

    connection.commit()
    connection.close()
    print("Banco de dados configurado com sucesso!")

if __name__ == "__main__":
    setup_database() # Teste de conexão com o banco de dados
