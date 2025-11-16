# Blue/Green Deployment Demo -- Kubernetes + Minikube

Implementación simple y reproducible de estrategia Blue/Green Deployment
para aplicaciones en Kubernetes.

## 📌 Objetivo del Proyecto

Este repositorio implementa una demo práctica del patrón **Blue/Green
Deployment** usando: - Minikube - Docker - Kubernetes Deployments +
Services - k6 para pruebas de carga - curl para verificación rápida

## 🖥️ Requisitos previos (Windows)

Instalar: - Docker Desktop - Minikube - kubectl - curl - k6 (via winget
o chocolatey)

## 📁 Estructura del Repo

    /
    ├── Dockerfile
    ├── README.md
    ├── blue/
    │   └── app.js
    ├── green/
    │   └── app.js
    ├── k8s/
    │   ├── deployment-blue.yaml
    │   ├── deployment-green.yaml
    │   └── service.yaml
    └── loadtest.js

## 1. Iniciar Minikube

    minikube start
    kubectl create namespace blue-green-demo
    kubectl get ns

## 2. Build de imágenes Docker

El Dockerfile está en la raíz.

### Blue:

    docker build -t demoapp-blue:v1 -f Dockerfile ./blue

### Green:

    docker build -t demoapp-green:v2 -f Dockerfile ./green

Cargar imágenes en Minikube:

    minikube image load demoapp-blue:v1
    minikube image load demoapp-green:v2

## 3. Deploy de Blue y Green

    kubectl apply -f k8s/deployment-blue.yaml -n blue-green-demo
    kubectl apply -f k8s/deployment-green.yaml -n blue-green-demo

Ver pods:

    kubectl get pods -n blue-green-demo -o wide

## 4. Service (NodePort)

    kubectl apply -f k8s/service.yaml -n blue-green-demo
    minikube service demo-app-bg-svc -n blue-green-demo --url

## 5. Validar Blue (tráfico inicial)

    curl http://127.0.0.1:XXXXX

Debe responder BLUE v1.

## 6. Prueba de carga (k6)

    $env:TARGET_URL = "http://127.0.0.1:XXXXX"
    k6 run loadtest.js

## 7. Validar Green internamente

    kubectl exec -it <pod-green> -n blue-green-demo -- curl http://localhost:3000

Debe responder GREEN v2.

## 8. Switch Blue → Green

Editar service.yaml:

    selector:
      version: green

Aplicar:

    kubectl apply -f k8s/service.yaml -n blue-green-demo

Validar:

    curl http://127.0.0.1:XXXXX

## 9. Prueba de carga nuevamente (Green)

    $env:TARGET_URL = "http://127.0.0.1:XXXXX"
    k6 run loadtest.js

## 10. Rollback (opcional)

Cambiar selector a `version: blue` y aplicar nuevamente.

## 🎯 Conclusión

La demo muestra: - dos versiones simultáneas (Blue/Green) - validación
previa a recibir tráfico - cambio de tráfico sin downtime - rollback
inmediato
