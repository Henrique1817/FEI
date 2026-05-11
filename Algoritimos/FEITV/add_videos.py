from repositories.video_repo import VideoRepository
from services.video_service import VideoService
from infra.database import setup_database

setup_database()
video_service = VideoService(VideoRepository())

video_service.add_video("A MAIOR TRAGÉDIA DA 3⁰ GUERRA MUNDIAL ACONTECEU", "https://www.youtube.com/watch?v=THLn_MskcVk")
video_service.add_video("A CASA CAIU! INFLUENCIADORES SÃO PRESOS PELA PF", "https://www.youtube.com/watch?v=bV3f6PMWfKg")
video_service.add_video("BLITZ DA ACF! O CARRO COM MENOR POTÊNCIA GANHA UM REMAP!", "https://www.youtube.com/watch?v=I22LMQpSDig")
print("Vídeo adicionado com sucesso!")