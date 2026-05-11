import os
from statistics import quantiles
from infra.database import get_connection
from models.videos import Video

class VideoRepository:
    """ Repositório de vídeos
    
    Funções:
    - save_video: Salva um novo vídeo no arquivo TXT e no SQLite3 de forma síncrona
    - search_videos: Busca vídeos pelo título
    """
    def __init__(self):
        self.table = "videos"
        self.likes_table = "likes"
        self.txt_path = os.path.join(os.path.dirname(__file__), '..', 'data', 'links_videos.txt')

    def save_video(self, title: str, link: str):
        """ Salva um novo vídeo no arquivo TXT e no SQLite3 de forma síncrona"""
        #Salva o vídeo no arquivo TXT
        with open(self.txt_path, 'a') as file: # Abre o arquivo TXT em modo de escrita (append)
            file.write(link + '\n')
            
            line_count = sum(1 for line in open(self.txt_path))
        
        #Salva o vídeo no SQLite3
        connection = get_connection()
        cursor = connection.cursor()

        if connection is None:
            raise ValueError("Conexão com o banco de dados não estabelecida")
        
        cursor.execute(
            f"INSERT INTO {self.table} (title, txt_reference_line) VALUES (?, ?)",
            (title, line_count)
        )
        connection.commit()
        connection.close()

    def search_videos(self, title: str):
        """ Busca vídeos pelo título """
        connection = get_connection()
        cursor = connection.cursor()

        if connection is None:
            raise ValueError("Conexão com o banco de dados não estabelecida")
        
        query = f"SELECT id, title, txt_reference_line FROM {self.table} WHERE title LIKE ?"
        cursor.execute(query, (f"%{title}%",))
        tupla = cursor.fetchall() # Retorna uma lista de tuplas com os dados dos vídeos
        connection.close()

        return [Video(id=row[0], title=row[1], txt_reference_line=row[2]) for row in tupla]
    
    def get_video_by_id(self, video_id: int):
        """ Busca vídeo por id """
        connection = get_connection()
        cursor = connection.cursor()
        try:
            cursor.execute(
                f"SELECT id, title, txt_reference_line FROM {self.table} WHERE id = ?",
                (video_id,)
            )
            row = cursor.fetchone()
            if not row:
                return None
            return Video(id=row[0], title=row[1], txt_reference_line=row[2])
        finally:
            connection.close()

    def set_video_reaction(self, user_id: int, video_id: int, reaction_type: str):
        """ Cria ou atualiza reação like/dislike de um usuário em um vídeo """
        connection = get_connection()
        cursor = connection.cursor()
        try:
            cursor.execute(
                f"SELECT id FROM {self.likes_table} WHERE user_id = ? AND video_id = ?",
                (user_id, video_id)
            )
            row = cursor.fetchone()
            if row:
                cursor.execute(
                    f"UPDATE {self.likes_table} SET type = ? WHERE id = ?",
                    (reaction_type, row[0])
                )
            else:
                cursor.execute(
                    f"INSERT INTO {self.likes_table} (user_id, video_id, type) VALUES (?, ?, ?)",
                    (user_id, video_id, reaction_type)
                )
            connection.commit()
        finally:
            connection.close()

    def remove_video_reaction(self, user_id: int, video_id: int):
        """ Remove reação de um usuário em um vídeo """
        connection = get_connection()
        cursor = connection.cursor()
        try:
            cursor.execute(
                f"DELETE FROM {self.likes_table} WHERE user_id = ? AND video_id = ?",
                (user_id, video_id)
            )
            connection.commit()
        finally:
            connection.close()

    def remove_video(self, video_id: int):
        """ Remove um vídeo do sistema """
        connection = get_connection()
        cursor = connection.cursor()
        try:
            cursor.execute(
                f"DELETE FROM {self.table} WHERE id = ?",
                (video_id,)
            )
            connection.commit()
        except Exception as e:
            connection.rollback()
            raise ValueError(f"Erro ao remover vídeo: {e}")
        finally:
            connection.close()

    def get_user_reaction(self, user_id: int, video_id: int):
        """ Retorna reação do usuário em um vídeo """
        connection = get_connection()
        cursor = connection.cursor()
        try:
            cursor.execute(
                f"SELECT type FROM {self.likes_table} WHERE user_id = ? AND video_id = ?",
                (user_id, video_id)
            )
            row = cursor.fetchone()
            return row[0] if row else None
        finally:
            connection.close()

    def get_video_reaction_counts(self, video_id: int):
        """ Retorna total de likes e dislikes por vídeo """
        connection = get_connection()
        cursor = connection.cursor()
        try:
            cursor.execute(
                f"SELECT type, COUNT(*) FROM {self.likes_table} WHERE video_id = ? GROUP BY type",
                (video_id,)
            )
            rows = cursor.fetchall()
            counts = {"like": 0, "dislike": 0}
            for reaction_type, total in rows:
                counts[reaction_type] = total
            return counts
        finally:
            connection.close()

    def get_ver_analises_de_videos(self):
        """ Retorna todas as analises de vídeos """
        connection = get_connection()
        cursor = connection.cursor()
        try:
            if connection is None:
                raise ValueError("Conexão com o banco de dados não estabelecida")

            cursor.execute(
                f"SELECT id, title, txt_reference_line FROM {self.table}"
            )
            rows = cursor.fetchall()
            return [Video(id=row[0], title=row[1], txt_reference_line=row[2]) for row in rows]
        finally:
            connection.close()

    def get_all_videos(self):
        """ Retorna todos os vídeos """
        connection = get_connection()
        cursor = connection.cursor()
        try: 
            if connection is None:
                raise ValueError("Conexão com o banco de dados não estabelecida")

            cursor.execute(
                f"SELECT id, title, txt_reference_line FROM {self.table}"
            )
            rows = cursor.fetchall()
            return [Video(id=row[0], title=row[1], txt_reference_line=row[2]) for row in rows]
        finally:
            connection.close()

    def get_top_five_videos(self):
        """ Retorna os cinco vídeos mais curtidos """
        connection = get_connection()
        cursor = connection.cursor()
        try:
            if connection is None:
                raise ValueError("Conexão com o banco de dados não estabelecida")

            cursor.execute(
                f"""
                SELECT videos.title, COUNT(likes.type) AS total_likes 
                FROM {self.likes_table} likes
                JOIN {self.table} videos ON likes.video_id = videos.id 
                GROUP BY likes.video_id 
                ORDER BY total_likes DESC 
                LIMIT 5
                """
            )
            rows = cursor.fetchall()
            return [{"title": row[0], "total_likes": row[1]} for row in rows]
        finally:
            connection.close()