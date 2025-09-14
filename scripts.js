// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar el carrusel manualmente
    var carouselElement = document.getElementById('lilyCarousel');
    var carousel = new bootstrap.Carousel(carouselElement, {
        interval: 3000,
        wrap: true
    });

    // Función para mostrar detalles en un modal
    window.showDetails = function(type) {
        const modalTitle = document.getElementById('detailModalTitle');
        const modalImage = document.getElementById('detailModalImage');
        const modalFeatures = document.getElementById('detailModalFeatures');
        const modalDescription = document.getElementById('detailModalDescription');
        
        // Limpiar contenido anterior
        modalFeatures.innerHTML = '';
        
        // Configurar contenido según el tipo de lirio
        switch(type) {
            case 'asiatico':
                modalTitle.textContent = 'Lirio Asiático';
                modalImage.src = 'images/lily1.jpg';
                modalImage.alt = 'Lirio Asiático';
                
                // Características
                const featuresAsiatico = [
                    'Florecen a principios del verano',
                    'No tienen fragancia',
                    'Colores muy vibrantes',
                    'Altura: 60-120 cm',
                    'Resistentes a enfermedades'
                ];
                featuresAsiatico.forEach(feature => {
                    const li = document.createElement('li');
                    li.textContent = feature;
                    modalFeatures.appendChild(li);
                });
                
                modalDescription.textContent = 'Los lirios asiáticos son los más fáciles de cultivar y vienen en una amplia gama de colores. Son ideales para principiantes y se multiplican rápidamente, formando grandes grupos con el tiempo. No requieren mucho mantenimiento y son perfectos para borduras y macetas.';
                break;
                
            case 'oriental':
                modalTitle.textContent = 'Lirio Oriental';
                modalImage.src = 'images/lily2.jpg';
                modalImage.alt = 'Lirio Oriental';
                
                // Características
                const featuresOriental = [
                    'Fragancia intensa y dulce',
                    'Flores grandes y espectaculares',
                    'Florecen a finales de verano',
                    'Altura: 90-150 cm',
                    'Prefieren climas cálidos'
                ];
                featuresOriental.forEach(feature => {
                    const li = document.createElement('li');
                    li.textContent = feature;
                    modalFeatures.appendChild(li);
                });
                
                modalDescription.textContent = 'Los lirios orientales son famosos por su fragancia embriagadora y sus flores grandes y vistosas. Son más exigentes que los asiáticos, requiriendo suelo ácido y buen drenaje. Son perfectos para cortar y llevar al interior debido a su perfume y belleza.';
                break;
                
            case 'trumpet':
                modalTitle.textContent = 'Lirio Trumpet';
                modalImage.src = 'images/lily3.jpg';
                modalImage.alt = 'Lirio Trumpet';
                
                // Características
                const featuresTrumpet = [
                    'Flores en forma de trompeta',
                    'Aroma dulce y penetrante',
                    'Florecen en verano',
                    'Altura: 120-180 cm',
                    'Muy resistentes al frío'
                ];
                featuresTrumpet.forEach(feature => {
                    const li = document.createElement('li');
                    li.textContent = feature;
                    modalFeatures.appendChild(li);
                });
                
                modalDescription.textContent = 'Los lirios trompeta son híbridos vigorosos con flores colgantes y un aroma intenso. Son muy altos y majestuosos, ideales como punto focal en el jardín. Requieren estacas para soporte debido a su altura y producen muchas flores por tallo.';
                break;
        }
        
        // Mostrar el modal
        const detailModal = new bootstrap.Modal(document.getElementById('detailModal'));
        detailModal.show();
    };

    // Inicializar tooltips si los hubiera
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});