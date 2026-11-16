// Bloquea los eventos que detectan si cambias de pestaña o minimizas
Object.defineProperty(document, 'visibilityState', {value: 'visible', writable: false});
Object.defineProperty(document, 'hidden', {value: false, writable: false});

// Elimina la capacidad de la página de escuchar cuando "sales" de ella
document.addEventListener = (function(oldAdd) {
    return function(type, listener, options) {
        if (type === 'visibilitychange' || type === 'blur') return;
        return oldAdd.apply(this, arguments);
    };
})(document.addEventListener);

window.addEventListener = (function(oldAdd) {
    return function(type, listener, options) {
        if (type === 'blur' || type === 'focusout') return;
        return oldAdd.apply(this, arguments);
    };
})(window.addEventListener);

console.log("¡Truco activado! Ya puedes cambiar de pestaña.");