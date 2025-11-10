import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";

export default function ProductListPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const colors = {
    primary: "#4F46E5",
    primaryHover: "#4338CA",
    background: "#F9FAFB",
    white: "#FFFFFF",
    border: "#E5E7EB",
    text: "#111827",
    textLight: "#6B7280",
    success: "#10B981",
    successHover: "#059669",
    danger: "#EF4444",
    warning: "#F59E0B",
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);

    loadProducts();
  }, []);

  const loadProducts = () => {
    setLoading(true);
    axiosClient
      .get("/api/products")
      .then((res) => {
        setProducts(res.data.result.content || []);
      })
      .catch((err) => {
        console.error("Lỗi khi tải sản phẩm:", err);
        alert("Không thể tải danh sách sản phẩm!");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const addToCart = async (product) => {
    try {
      await axiosClient.post("/api/cart/add", {
        productId: product.id,
        quantity: 1,
      });
      alert(`✅ Đã thêm "${product.name}" vào giỏ hàng!`);
    } catch (error) {
      console.error("Lỗi thêm giỏ hàng:", error);
      if (error.response?.status === 401) {
        alert("⚠️ Bạn cần đăng nhập trước!");
        window.location.href = "/login";
      } else {
        alert("⚠️ Không thể thêm sản phẩm vào giỏ hàng!");
      }
    }
  };

  const handleLogout = () => {
    // eslint-disable-next-line no-restricted-globals
    if (window.confirm("Bạn có chắc muốn đăng xuất?")) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
  };

  const goToCart = () => {
    window.location.href = "/cart";
  };

  const goToOrders = () => {
    window.location.href = "/orders";
  };

  const pageStyle = {
    minHeight: "100vh",
    backgroundColor: colors.background,
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  };

  const headerStyle = {
    backgroundColor: colors.white,
    borderBottom: `1px solid ${colors.border}`,
    padding: "20px 0",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
  };

  const headerContentStyle = {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  };

  const headerTitleStyle = {
    fontSize: "24px",
    fontWeight: "600",
    color: colors.text,
    margin: 0,
    display: "flex",
    alignItems: "center",
    gap: "10px",
  };

  const headerActionsStyle = {
    display: "flex",
    gap: "12px",
  };

  const buttonBaseStyle = {
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s",
    display: "flex",
    alignItems: "center",
    gap: "6px",
  };

  const btnCartStyle = {
    ...buttonBaseStyle,
    backgroundColor: colors.primary,
    color: colors.white,
  };

  const btnOrdersStyle = {
    ...buttonBaseStyle,
    backgroundColor: colors.success,
    color: colors.white,
  };

  const btnLogoutStyle = {
    ...buttonBaseStyle,
    backgroundColor: colors.white,
    color: colors.text,
    border: `1px solid ${colors.border}`,
  };

  const contentStyle = {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "30px 20px",
  };

  const productGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "24px",
    marginTop: "20px",
  };

  const productCardStyle = {
    backgroundColor: colors.white,
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.06)",
    transition: "all 0.2s",
    border: `1px solid ${colors.border}`,
  };

  const productImageStyle = {
    fontSize: "60px",
    textAlign: "center",
    padding: "30px 0",
    backgroundColor: colors.background,
    borderRadius: "8px",
    marginBottom: "16px",
  };

  const productNameStyle = {
    fontSize: "18px",
    fontWeight: "600",
    color: colors.text,
    marginBottom: "12px",
  };

  const productPriceStyle = {
    fontSize: "20px",
    fontWeight: "700",
    color: colors.primary,
    marginBottom: "16px",
  };

  const btnAddCartStyle = {
    ...buttonBaseStyle,
    width: "100%",
    backgroundColor: colors.primary,
    color: colors.white,
    justifyContent: "center",
  };

  const emptyStateStyle = {
    textAlign: "center",
    padding: "60px 20px",
    color: colors.textLight,
  };

  const emptyIconStyle = {
    fontSize: "80px",
    marginBottom: "20px",
  };

  return (
    <div style={pageStyle}>
      <header style={headerStyle}>
        <div style={headerContentStyle}>
          <h1 style={headerTitleStyle}>
            <span>🛍️</span> Flower Management System
          </h1>
          <div style={headerActionsStyle}>
            <button
              style={btnCartStyle}
              onClick={goToCart}
              onMouseEnter={(e) =>
                (e.target.style.backgroundColor = colors.primaryHover)
              }
              onMouseLeave={(e) =>
                (e.target.style.backgroundColor = colors.primary)
              }
            >
              🛒 Giỏ hàng
            </button>
            {isLoggedIn && (
              <>
                <button
                  style={btnOrdersStyle}
                  onClick={goToOrders}
                  onMouseEnter={(e) =>
                    (e.target.style.backgroundColor = colors.successHover)
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.backgroundColor = colors.success)
                  }
                >
                  📦 Đơn hàng
                </button>
                <button
                  style={btnLogoutStyle}
                  onClick={handleLogout}
                  onMouseEnter={(e) =>
                    (e.target.style.backgroundColor = colors.background)
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.backgroundColor = colors.white)
                  }
                >
                  🚪 Đăng xuất
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <div style={contentStyle}>
        {loading ? (
          <div style={emptyStateStyle}>
            <div style={emptyIconStyle}>⏳</div>
            <h3 style={{ fontSize: "20px", marginBottom: "10px" }}>
              Đang tải sản phẩm...
            </h3>
            <p>Vui lòng chờ trong giây lát</p>
          </div>
        ) : products.length === 0 ? (
          <div style={emptyStateStyle}>
            <div style={emptyIconStyle}>📦</div>
            <h3 style={{ fontSize: "20px", marginBottom: "10px" }}>
              Chưa có sản phẩm nào
            </h3>
            <p>Hãy quay lại sau nhé!</p>
          </div>
        ) : (
          <div style={productGridStyle}>
            {products.map((product) => (
              <div
                key={product.id}
                style={productCardStyle}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 4px 12px rgba(0, 0, 0, 0.1)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 2px 4px rgba(0, 0, 0, 0.06)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={productImageStyle}>🛍️</div>
                <div>
                  <h3 style={productNameStyle}>{product.name}</h3>
                  <div style={productPriceStyle}>
                    {product.price.toLocaleString("vi-VN")} ₫
                  </div>
                  <button
                    style={btnAddCartStyle}
                    onClick={() => addToCart(product)}
                    onMouseEnter={(e) =>
                      (e.target.style.backgroundColor = colors.primaryHover)
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.backgroundColor = colors.primary)
                    }
                  >
                    ➕ Thêm vào giỏ
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
