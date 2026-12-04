import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { slugify, categoryLabel } from "../data/products";

export const ProductCard = ({ product, onInquire }) => {
  const handleId = `product-card-${slugify(product.name)}`;
  return (
    <article className="group card-mp flex flex-col h-full" data-testid={handleId}>
      <Link
        to={`/products/${product.slug}`}
        className="bg-white aspect-[3/2] flex items-center justify-center relative"
        aria-label={`View ${product.name}`}
        tabIndex={-1}
      >
        {product.image ? (
          <img src={product.image} alt={product.name} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-contain" />
        ) : (
          <img
            src="/logo.png"
            alt="MP Industries logo"
            style={{ width: "42%", height: "auto", objectFit: "contain", opacity: 0.12 }}
          />
        )}
      </Link>

      <div className="p-3 sm:p-4 flex flex-col gap-1 sm:gap-1.5 flex-1 border-t border-hairline">
        <div className="text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.08em] text-[#3A3F45]">
          {categoryLabel(product.category)}
        </div>
        <h3 className="font-display font-bold text-[19px] sm:text-[24px] leading-[1.05] text-black line-clamp-2 min-h-[40px] sm:min-h-[50px]">
          <Link to={`/products/${product.slug}`} className="hover:text-[#C04028] transition-colors" data-testid={`${handleId}-link`}>
            {product.name}
          </Link>
        </h3>
        <p className="text-[14px] leading-relaxed flex-1 text-[#3A3F45] line-clamp-2 max-sm:hidden">{product.detail}</p>
        <button
          type="button"
          onClick={() => onInquire(product)}
          className="btn-primary mt-2 sm:mt-3 w-full justify-between max-sm:!px-3 max-sm:!py-2.5 max-sm:!text-[12px]"
          data-testid={`${handleId}-inquire-btn`}
        >
          <span>Inquire<span className="max-sm:hidden"> now</span></span> <ArrowRight size={18} strokeWidth={2.5} />
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
