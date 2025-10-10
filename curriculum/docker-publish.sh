#!/bin/bash

# Script para publicar no DockerHub com verificações
# Gustavo Costa - Portfolio

# Cores
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}🐳 Publicando Portfolio no DockerHub${NC}"
echo ""

# Verificar se Docker está rodando
if ! docker info > /dev/null 2>&1; then
    echo -e "${RED}❌ Docker não está rodando!${NC}"
    exit 1
fi

# Solicitar dados do usuário
echo -e "${YELLOW}📝 Configuração do DockerHub:${NC}"
read -p "Digite seu username do DockerHub: " USERNAME
read -p "Digite o nome do repositório (ex: curriculum-portfolio): " REPO_NAME

# Gerar nome único com timestamp se necessário
TIMESTAMP=$(date +%Y%m%d)
UNIQUE_REPO="${REPO_NAME}-${TIMESTAMP}"

echo ""
echo -e "${BLUE}📊 Opções de nome:${NC}"
echo -e "1. ${USERNAME}/${REPO_NAME}"
echo -e "2. ${USERNAME}/${UNIQUE_REPO} (com timestamp)"
echo -e "3. Digitar nome personalizado"
echo ""

read -p "Escolha uma opção (1/2/3): " OPTION

case $OPTION in
    1)
        FULL_NAME="${USERNAME}/${REPO_NAME}"
        ;;
    2)
        FULL_NAME="${USERNAME}/${UNIQUE_REPO}"
        ;;
    3)
        read -p "Digite o nome completo (username/repo): " FULL_NAME
        ;;
    *)
        echo -e "${RED}❌ Opção inválida!${NC}"
        exit 1
        ;;
esac

echo ""
echo -e "${BLUE}🔨 Fazendo build da imagem...${NC}"

# Build da imagem
docker build -t curriculum-portfolio .

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Erro no build!${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Build concluído!${NC}"

# Tag para DockerHub
echo -e "${BLUE}🏷️  Criando tag: ${FULL_NAME}${NC}"
docker tag curriculum-portfolio ${FULL_NAME}

# Verificar se a tag foi criada
if ! docker images | grep -q ${FULL_NAME}; then
    echo -e "${RED}❌ Erro ao criar tag!${NC}"
    exit 1
fi

# Push para DockerHub
echo -e "${BLUE}📤 Fazendo push para DockerHub...${NC}"
echo -e "${YELLOW}💡 Se der erro 'denied', o repositório pode já existir ou você precisa criá-lo no DockerHub primeiro${NC}"

docker push ${FULL_NAME}

if [ $? -eq 0 ]; then
    echo ""
    echo -e "${GREEN}🎉 Sucesso! Imagem publicada:${NC}"
    echo -e "${GREEN}📍 ${FULL_NAME}${NC}"
    echo ""
    echo -e "${BLUE}🚀 Para usar em qualquer lugar:${NC}"
    echo -e "${YELLOW}docker pull ${FULL_NAME}${NC}"
    echo -e "${YELLOW}docker run -p 80:80 ${FULL_NAME}${NC}"
    echo ""
    
    # Salvar informações para uso futuro
    echo "${FULL_NAME}" > .docker-image-name
    echo -e "${GREEN}💾 Nome da imagem salvo em .docker-image-name${NC}"
    
else
    echo ""
    echo -e "${RED}❌ Erro no push!${NC}"
    echo ""
    echo -e "${YELLOW}💡 Possíveis soluções:${NC}"
    echo -e "${YELLOW}1. Criar o repositório no DockerHub primeiro:${NC}"
    echo -e "${YELLOW}   https://hub.docker.com/repository/create${NC}"
    echo -e "${YELLOW}2. Usar um nome diferente${NC}"
    echo -e "${YELLOW}3. Verificar se você tem permissão${NC}"
    echo ""
    echo -e "${BLUE}🔄 Execute o script novamente com um nome diferente${NC}"
    exit 1
fi

# Mostrar informações da imagem
echo -e "${BLUE}📊 Tamanho da imagem:${NC}"
docker images | grep curriculum-portfolio

echo ""
echo -e "${GREEN}✨ Deploy completo!${NC}"