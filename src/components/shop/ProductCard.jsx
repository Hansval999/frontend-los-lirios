import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { ShoppingCart, X, Eye } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [abierto, setAbierto] = useState(false);

  const sinStock =
    product.stock !== undefined &&
    product.stock !== null &&
    Number(product.stock) <= 0;

  const handleAgregar = (e) => {
    e.stopPropagation();
    if (sinStock) return;
    addItem({ ...product, precio: parseFloat(product.precio) });
    toast.success(`${product.nombre} agregado al carrito`);
  };

  return (
    <>
      {/* Tarjeta del catálogo */}
      <div
        onClick={() => setAbierto(true)}
        className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group flex flex-col"
      >
        <div className="relative overflow-hidden">
          <img
            src={product.imagen_url || 'https://placehold.co/400x400'}
            alt={product.nombre}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <span className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Eye size={13} /> Ver detalle
          </span>
        </div>

        <div className="p-4 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="font-semibold text-gray-800 group-hover:text-[#2d6a4f] transition-colors">
              {product.nombre}
            </h3>
            <p className="text-sm text-gray-500 mt-1 mb-3">
              {product.descripcion
                ? `${product.descripcion.slice(0, 60)}...`
                : 'Sin descripción.'}
            </p>
          </div>

          <div className="flex justify-between items-center pt-2 border-t border-gray-100">
            <span className="text-[#2d6a4f] font-bold text-base">
              S/. {parseFloat(product.precio || 0).toFixed(2)}
            </span>
            <button
              type="button"
              onClick={handleAgregar}
              disabled={sinStock}
              title={sinStock ? 'Agotado' : 'Agregar al carrito'}
              className={`p-2 rounded-full transition-colors ${
                sinStock
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-[#2d6a4f] text-white hover:bg-[#1b4332]'
              }`}
            >
              <ShoppingCart size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Modal de detalle completo */}
      {abierto && (
        <div
          onClick={() => setAbierto(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl relative animate-fade-in"
          >
            <button
              type="button"
              onClick={() => setAbierto(false)}
              aria-label="Cerrar detalle"
              className="absolute top-3 right-3 z-10 bg-white/90 hover:bg-white text-gray-700 p-2 rounded-full shadow-md transition-colors"
            >
              <X size={20} />
            </button>

            <img
              src={product.imagen_url || 'https://placehold.co/600x400'}
              alt={product.nombre}
              className="w-full h-64 sm:h-72 object-cover"
            />

            <div className="p-6">
              {product.categoria_nombre && (
                <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#2d6a4f] bg-[#2d6a4f]/10 px-3 py-1 rounded-full mb-2">
                  {product.categoria_nombre}
                </span>
              )}

              <h2 className="font-display text-2xl font-bold text-gray-800 mb-2">
                {product.nombre}
              </h2>

              <p className="text-gray-600 text-sm sm:text-base leading-relaxed whitespace-pre-line mb-5">
                {product.descripcion || 'Sin descripción disponible.'}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100 gap-4">
                <div>
                  <p className="text-xs text-gray-400">Precio</p>
                  <span className="text-2xl font-bold text-[#2d6a4f]">
                    S/. {parseFloat(product.precio || 0).toFixed(2)}
                  </span>
                  {product.stock !== undefined && product.stock !== null && (
                    <p className="text-xs text-gray-500 mt-0.5">
                      {sinStock ? 'Sin stock' : `Disponibles: ${product.stock}`}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  disabled={sinStock}
                  onClick={(e) => {
                    handleAgregar(e);
                    setAbierto(false);
                  }}
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-colors ${
                    sinStock
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-[#2d6a4f] text-white hover:bg-[#1b4332]'
                  }`}
                >
                  <ShoppingCart size={18} />
                  {sinStock ? 'Agotado' : 'Agregar al carrito'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}