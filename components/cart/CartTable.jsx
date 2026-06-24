import { FiTrash2 } from "react-icons/fi";

export default function CartTable({ items, onRemove, onUpdateQuantity }) {
  return (
    <div className="w-full">
      {/* Table Header */}
      <div className="hidden sm:grid grid-cols-[2.5fr_1fr_1.2fr_1fr_auto] gap-4 pb-4 border-b border-light-bg mb-2">
        {["Product", "Price", "Quantity", "Total", ""].map((header) => (
          <span 
            key={header} 
            className="font-sans text-[11px] uppercase tracking-widest text-mid-text font-semibold"
          >
            {header}
          </span>
        ))}
      </div>

      {/* Product List */}
      <div className="divide-y divide-light-bg/60">
        {items.map((item) => {
          const itemPrice = typeof item.price === "string" 
            ? parseInt(item.price.replace(/[^0-9]/g, "")) 
            : item.price || 0;

          return (
            <div 
              key={item.key} 
              className="grid grid-cols-1 sm:grid-cols-[2.5fr_1fr_1.2fr_1fr_auto] gap-6 items-center py-6 sm:py-8"
            >
              {/* Column 1: Product Thumbnail & Details */}
              <div className="flex items-center gap-5">
                <div className="w-20 h-24 shrink-0 overflow-hidden border border-light-bg bg-white rounded-none">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover object-center" 
                  />
                </div>
                <div className="space-y-1">
                  <p className="font-sans text-[14px] font-semibold text-dark-text tracking-wide leading-snug">
                    {item.title}
                  </p>
                  <div className="space-y-0.5 text-[11px] font-medium text-mid-text/90">
                    {item.color && <p>Color: <span className="text-dark-text">{item.color}</span></p>}
                    {item.size && <p>Size: <span className="text-dark-text">{item.size}</span></p>}
                    {item.season && (
                      <p>
                        Season: <span className="text-gold font-bold tracking-wide uppercase text-[10px]">{item.season}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Column 2: Unit Price */}
              <div className="flex sm:block justify-between items-center text-sm">
                <span className="sm:hidden text-xs uppercase tracking-wider text-mid-text/70 font-medium">Price</span>
                <p className="font-sans text-dark-text font-medium">PKR {itemPrice.toLocaleString()}</p>
              </div>

              {/* Column 3: Custom Stepper Box */}
              <div className="flex sm:block justify-between items-center">
                <span className="sm:hidden text-xs uppercase tracking-wider text-mid-text/70 font-medium">Quantity</span>
                <div className="flex items-center border border-light-bg bg-white w-fit rounded-none shadow-2xs">
                  <button 
                    onClick={() => onUpdateQuantity(item.key, item.quantity - 1)} 
                    className="w-9 h-9 flex items-center justify-center font-sans text-mid-text hover:bg-light-bg hover:text-dark-text text-base select-none transition-colors"
                  >
                    −
                  </button>
                  <span className="w-9 h-9 flex items-center justify-center font-sans text-[13px] font-bold text-dark-text border-x border-light-bg">
                    {item.quantity}
                  </span>
                  <button 
                    onClick={() => onUpdateQuantity(item.key, item.quantity + 1)} 
                    className="w-9 h-9 flex items-center justify-center font-sans text-mid-text hover:bg-light-bg hover:text-dark-text text-base select-none transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Column 4: Row Total */}
              <div className="flex sm:block justify-between items-center text-sm">
                <span className="sm:hidden text-xs uppercase tracking-wider text-mid-text/70 font-medium">Total</span>
                <p className="font-sans font-bold text-dark-text tracking-wide">
                  PKR {(itemPrice * item.quantity).toLocaleString()}
                </p>
              </div>

              {/* Column 5: Remove Trigger */}
              <div className="flex justify-end sm:block">
                <button 
                  onClick={() => onRemove(item.key)} 
                  className="text-mid-text/60 hover:text-red-600 transition-colors duration-200 p-2 cursor-pointer"
                  aria-label="Remove item"
                >
                  <FiTrash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}