import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [processingItems, setProcessingItems] = useState({});
  const [showOrderPopup, setShowOrderPopup] = useState(false);
  const [orderForm, setOrderForm] = useState({
    shippingAddress: "",
    phoneNumber: "",
    paymentMethod: "COD",
    notes: "",
  });
  const [addressData, setAddressData] = useState({
    city: "",
    district: "",
    ward: "",
    detail: "",
  });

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
    dangerHover: "#DC2626",
  };

  const loadCart = async () => {
    setLoading(true);
    try {
      const res = await axiosClient.get("/api/cart");
      const result = res.data?.result;
      if (result) {
        setCartItems(result.cartItems || []);
        setTotalAmount(result.totalAmount || 0);
      }
    } catch (err) {
      console.error(err);
      const errorMsg = err.response?.data?.message || "Không thể tải giỏ hàng.";
      alert(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);

    if (!token) {
      return;
    }

    loadCart();
  }, []);

  useEffect(() => {
    const { city, district, ward, detail } = addressData;
    const fullAddress = [detail, ward, district, city]
      .filter(Boolean)
      .join(", ");
    handleFormChange("shippingAddress", fullAddress);
  }, [addressData]);

  const updateQuantity = async (cartItemId, newQuantity) => {
    if (newQuantity < 1) {
      alert("Số lượng phải lớn hơn 0!");
      return;
    }

    setProcessingItems((prev) => ({ ...prev, [cartItemId]: true }));

    try {
      await axiosClient.put(`/api/cart/items/${cartItemId}`, {
        quantity: newQuantity,
      });
      await loadCart();
    } catch (err) {
      console.error(err);
      const errorMsg =
        err.response?.data?.message || "Không thể cập nhật số lượng!";
      alert(errorMsg);
    } finally {
      setProcessingItems((prev) => {
        const newState = { ...prev };
        delete newState[cartItemId];
        return newState;
      });
    }
  };

  const removeItem = async (cartItemId) => {
    if (!window.confirm("Bạn có chắc muốn xóa sản phẩm này khỏi giỏ hàng?"))
      return;

    setProcessingItems((prev) => ({ ...prev, [cartItemId]: true }));

    try {
      await axiosClient.delete(`/api/cart/items/${cartItemId}`);
      await loadCart();
    } catch (err) {
      console.error(err);
      const errorMsg = err.response?.data?.message || "Không thể xóa sản phẩm!";
      alert(errorMsg);
    } finally {
      setProcessingItems((prev) => {
        const newState = { ...prev };
        delete newState[cartItemId];
        return newState;
      });
    }
  };

  const clearCart = async () => {
    if (!window.confirm("Bạn có chắc muốn xóa toàn bộ giỏ hàng?")) return;

    setLoading(true);
    try {
      await axiosClient.delete("/api/cart/clear");
      await loadCart();
    } catch (err) {
      console.error(err);
      const errorMsg = err.response?.data?.message || "Không thể xóa giỏ hàng!";
      alert(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const openOrderPopup = () => {
    if (cartItems.length === 0) {
      alert("Giỏ hàng trống!");
      return;
    }
    setShowOrderPopup(true);
  };

  const closeOrderPopup = () => {
    setShowOrderPopup(false);
    setOrderForm({
      shippingAddress: "",
      phoneNumber: "",
      paymentMethod: "COD",
      notes: "",
    });
  };

  const handleFormChange = (field, value) => {
    setOrderForm((prev) => ({ ...prev, [field]: value }));
  };

  const createOrder = async () => {
    if (!orderForm.shippingAddress.trim()) {
      alert("Vui lòng nhập địa chỉ giao hàng!");
      return;
    }

    if (!orderForm.phoneNumber.trim()) {
      alert("Vui lòng nhập số điện thoại!");
      return;
    }

    setLoading(true);
    try {
      const res = await axiosClient.post("/api/orders", {
        shippingAddress: orderForm.shippingAddress,
        paymentMethod: orderForm.paymentMethod,
        notes: orderForm.notes || "",
      });

      const orderId = res.data?.result?.id;
      if (orderId) {
        localStorage.setItem("orderId", orderId);
        alert("✅ Đặt hàng thành công!");
        closeOrderPopup();
        window.location.href = "/orders";
      } else {
        alert("Đặt hàng thất bại.");
      }
    } catch (err) {
      console.error(err);
      const errorMsg = err.response?.data?.message || "Lỗi khi đặt hàng!";
      alert(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => {
    window.location.href = "/products";
  };

  const goToLogin = () => {
    window.location.href = "/login";
  };

  // Styles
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
    maxWidth: "900px",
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

  const btnBackStyle = {
    padding: "10px 20px",
    backgroundColor: colors.white,
    color: colors.text,
    border: `1px solid ${colors.border}`,
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s",
  };

  const contentStyle = {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "30px 20px",
  };

  const cartCardStyle = {
    backgroundColor: colors.white,
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.06)",
    marginBottom: "20px",
  };

  const cartItemStyle = {
    display: "flex",
    alignItems: "center",
    padding: "16px",
    borderBottom: `1px solid ${colors.border}`,
    gap: "16px",
    opacity: 1,
    transition: "opacity 0.2s",
  };

  const itemImageStyle = {
    width: "80px",
    height: "80px",
    borderRadius: "8px",
    backgroundColor: colors.background,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "40px",
    flexShrink: 0,
  };

  const itemDetailsStyle = {
    flex: 1,
  };

  const itemNameStyle = {
    fontSize: "16px",
    fontWeight: "600",
    color: colors.text,
    marginBottom: "8px",
  };

  const itemPriceStyle = {
    fontSize: "14px",
    color: colors.textLight,
    marginBottom: "12px",
  };

  const quantityControlStyle = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  };

  const quantityBtnStyle = {
    width: "32px",
    height: "32px",
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.white,
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "18px",
    fontWeight: "600",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.2s",
  };

  const quantityDisplayStyle = {
    minWidth: "40px",
    textAlign: "center",
    fontSize: "16px",
    fontWeight: "600",
    color: colors.text,
  };

  const deleteBtnStyle = {
    padding: "8px 16px",
    backgroundColor: colors.danger,
    color: colors.white,
    border: "none",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s",
  };

  const clearCartBtnStyle = {
    padding: "10px 20px",
    backgroundColor: colors.danger,
    color: colors.white,
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s",
    marginBottom: "20px",
  };

  const summaryCardStyle = {
    backgroundColor: colors.white,
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.06)",
  };

  const totalRowStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "20px",
    fontWeight: "600",
    color: colors.text,
    marginBottom: "20px",
    paddingTop: "16px",
    borderTop: `2px solid ${colors.border}`,
  };

  const btnOrderStyle = {
    width: "100%",
    padding: "14px",
    backgroundColor: colors.success,
    color: colors.white,
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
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

  const disabledStyle = {
    opacity: 0.5,
    cursor: "not-allowed",
  };

  // Popup styles
  const popupOverlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    padding: "20px",
  };

  const popupContentStyle = {
    backgroundColor: colors.white,
    borderRadius: "16px",
    padding: "32px",
    maxWidth: "500px",
    width: "100%",
    maxHeight: "90vh",
    overflowY: "auto",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
  };

  const popupHeaderStyle = {
    fontSize: "24px",
    fontWeight: "600",
    color: colors.text,
    marginBottom: "24px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
  };

  const formGroupStyle = {
    marginBottom: "20px",
  };

  const labelStyle = {
    display: "block",
    fontSize: "14px",
    fontWeight: "500",
    color: colors.text,
    marginBottom: "8px",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    border: `1px solid ${colors.border}`,
    borderRadius: "8px",
    fontSize: "14px",
    color: colors.text,
    transition: "all 0.2s",
    boxSizing: "border-box",
  };

  const textareaStyle = {
    ...inputStyle,
    minHeight: "80px",
    resize: "vertical",
    fontFamily: "inherit",
  };

  const paymentMethodsStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "12px",
  };

  const paymentOptionStyle = (isSelected) => ({
    padding: "16px",
    border: `2px solid ${isSelected ? colors.primary : colors.border}`,
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.2s",
    backgroundColor: isSelected ? `${colors.primary}10` : colors.white,
    textAlign: "center",
  });

  const paymentIconStyle = {
    fontSize: "32px",
    marginBottom: "8px",
  };

  const paymentTextStyle = (isSelected) => ({
    fontSize: "14px",
    fontWeight: "600",
    color: isSelected ? colors.primary : colors.text,
  });

  const popupActionsStyle = {
    display: "flex",
    gap: "12px",
    marginTop: "24px",
  };

  const btnCancelStyle = {
    flex: 1,
    padding: "14px",
    backgroundColor: colors.white,
    color: colors.text,
    border: `1px solid ${colors.border}`,
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
  };

  const btnConfirmStyle = {
    flex: 1,
    padding: "14px",
    backgroundColor: colors.success,
    color: colors.white,
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
  };

  return (
    <div style={pageStyle}>
      <header style={headerStyle}>
        <div style={headerContentStyle}>
          <h1 style={headerTitleStyle}>
            <span>🛒</span> Giỏ hàng của bạn
          </h1>
          <button
            style={btnBackStyle}
            onClick={goBack}
            onMouseEnter={(e) =>
              (e.target.style.backgroundColor = colors.background)
            }
            onMouseLeave={(e) =>
              (e.target.style.backgroundColor = colors.white)
            }
          >
            ← Tiếp tục mua sắm
          </button>
        </div>
      </header>

      <div style={contentStyle}>
        {!isLoggedIn ? (
          <div style={emptyStateStyle}>
            <div style={emptyIconStyle}>🔒</div>
            <h3 style={{ fontSize: "20px", marginBottom: "10px" }}>
              Vui lòng đăng nhập
            </h3>
            <p style={{ marginBottom: "20px" }}>
              Bạn cần đăng nhập để xem giỏ hàng
            </p>
            <button
              style={btnOrderStyle}
              onClick={goToLogin}
              onMouseEnter={(e) =>
                (e.target.style.backgroundColor = colors.successHover)
              }
              onMouseLeave={(e) =>
                (e.target.style.backgroundColor = colors.success)
              }
            >
              Đăng nhập ngay
            </button>
          </div>
        ) : loading && cartItems.length === 0 ? (
          <div style={emptyStateStyle}>
            <div style={emptyIconStyle}>⏳</div>
            <h3 style={{ fontSize: "20px", marginBottom: "10px" }}>
              Đang tải...
            </h3>
          </div>
        ) : cartItems.length === 0 ? (
          <div style={emptyStateStyle}>
            <div style={emptyIconStyle}>🛒</div>
            <h3 style={{ fontSize: "20px", marginBottom: "10px" }}>
              Giỏ hàng trống
            </h3>
            <p style={{ marginBottom: "20px" }}>
              Hãy thêm sản phẩm vào giỏ hàng nhé!
            </p>
            <button
              style={btnOrderStyle}
              onClick={goBack}
              onMouseEnter={(e) =>
                (e.target.style.backgroundColor = colors.successHover)
              }
              onMouseLeave={(e) =>
                (e.target.style.backgroundColor = colors.success)
              }
            >
              Mua sắm ngay
            </button>
          </div>
        ) : (
          <>
            <button
              style={{
                ...clearCartBtnStyle,
                ...(loading ? disabledStyle : {}),
              }}
              onClick={clearCart}
              disabled={loading}
              onMouseEnter={(e) =>
                !loading &&
                (e.target.style.backgroundColor = colors.dangerHover)
              }
              onMouseLeave={(e) =>
                !loading && (e.target.style.backgroundColor = colors.danger)
              }
            >
              🗑️ Xóa toàn bộ giỏ hàng
            </button>

            <div style={cartCardStyle}>
              {cartItems.map((item, index) => {
                const isProcessing = processingItems[item.id];
                return (
                  <div
                    key={item.id}
                    style={{
                      ...cartItemStyle,
                      borderBottom:
                        index === cartItems.length - 1
                          ? "none"
                          : `1px solid ${colors.border}`,
                      opacity: isProcessing ? 0.5 : 1,
                    }}
                  >
                    <div style={itemImageStyle}>🛍️</div>
                    <div style={itemDetailsStyle}>
                      <div style={itemNameStyle}>{item.productName}</div>
                      <div style={itemPriceStyle}>
                        Giá: {item.unitPrice.toLocaleString("vi-VN")} ₫
                      </div>
                      <div style={quantityControlStyle}>
                        <button
                          style={{
                            ...quantityBtnStyle,
                            ...(isProcessing || item.quantity <= 1
                              ? disabledStyle
                              : {}),
                          }}
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          disabled={isProcessing || item.quantity <= 1}
                          onMouseEnter={(e) =>
                            !isProcessing &&
                            item.quantity > 1 &&
                            (e.target.style.backgroundColor = colors.background)
                          }
                          onMouseLeave={(e) =>
                            !isProcessing &&
                            (e.target.style.backgroundColor = colors.white)
                          }
                        >
                          −
                        </button>
                        <div style={quantityDisplayStyle}>{item.quantity}</div>
                        <button
                          style={{
                            ...quantityBtnStyle,
                            ...(isProcessing ? disabledStyle : {}),
                          }}
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          disabled={isProcessing}
                          onMouseEnter={(e) =>
                            !isProcessing &&
                            (e.target.style.backgroundColor = colors.background)
                          }
                          onMouseLeave={(e) =>
                            !isProcessing &&
                            (e.target.style.backgroundColor = colors.white)
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-end",
                        gap: "12px",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "18px",
                          fontWeight: "600",
                          color: colors.primary,
                        }}
                      >
                        {(item.quantity * item.unitPrice).toLocaleString(
                          "vi-VN"
                        )}{" "}
                        ₫
                      </div>
                      <button
                        style={{
                          ...deleteBtnStyle,
                          ...(isProcessing ? disabledStyle : {}),
                        }}
                        onClick={() => removeItem(item.id)}
                        disabled={isProcessing}
                        onMouseEnter={(e) =>
                          !isProcessing &&
                          (e.target.style.backgroundColor = colors.dangerHover)
                        }
                        onMouseLeave={(e) =>
                          !isProcessing &&
                          (e.target.style.backgroundColor = colors.danger)
                        }
                      >
                        🗑️ Xóa
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={summaryCardStyle}>
              <div style={totalRowStyle}>
                <span>Tổng cộng:</span>
                <span style={{ color: colors.primary }}>
                  {totalAmount.toLocaleString("vi-VN")} ₫
                </span>
              </div>
              <button
                style={{
                  ...btnOrderStyle,
                  ...(loading ? disabledStyle : {}),
                }}
                onClick={openOrderPopup}
                disabled={loading}
                onMouseEnter={(e) =>
                  !loading &&
                  (e.target.style.backgroundColor = colors.successHover)
                }
                onMouseLeave={(e) =>
                  !loading && (e.target.style.backgroundColor = colors.success)
                }
              >
                {loading ? "Đang xử lý..." : "Đặt hàng 🛒"}
              </button>
            </div>
          </>
        )}

        {/* Order Popup */}
        {showOrderPopup && (
          <div
            style={popupOverlayStyle}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeOrderPopup();
            }}
          >
            <div style={popupContentStyle}>
              <h2 style={popupHeaderStyle}>
                <span>📦</span> Thông tin đặt hàng
              </h2>

              {/* Địa chỉ tách phần */}
              <div style={formGroupStyle}>
                <label style={labelStyle}>
                  Địa chỉ giao hàng{" "}
                  <span style={{ color: colors.danger }}>*</span>
                </label>

                {/* Address */}
                <input
                  type="text"
                  style={inputStyle}
                  placeholder="Số nhà, tên đường..."
                  value={orderForm.address || ""}
                  onChange={(e) => {
                    const newAddress = e.target.value;
                    const newShipping = [
                      newAddress,
                      orderForm.ward,
                      orderForm.district,
                      orderForm.city,
                    ]
                      .filter(Boolean)
                      .join(", ");
                    handleFormChange("address", newAddress);
                    handleFormChange("shippingAddress", newShipping);
                  }}
                  onFocus={(e) => (e.target.style.borderColor = colors.primary)}
                  onBlur={(e) => (e.target.style.borderColor = colors.border)}
                />

                {/* Ward */}
                <input
                  type="text"
                  style={{ ...inputStyle, marginTop: "10px" }}
                  placeholder="Phường/Xã..."
                  value={orderForm.ward || ""}
                  onChange={(e) => {
                    const newWard = e.target.value;
                    const newShipping = [
                      orderForm.address,
                      newWard,
                      orderForm.district,
                      orderForm.city,
                    ]
                      .filter(Boolean)
                      .join(", ");
                    handleFormChange("ward", newWard);
                    handleFormChange("shippingAddress", newShipping);
                  }}
                  onFocus={(e) => (e.target.style.borderColor = colors.primary)}
                  onBlur={(e) => (e.target.style.borderColor = colors.border)}
                />

                {/* District */}
                <input
                  type="text"
                  style={{ ...inputStyle, marginTop: "10px" }}
                  placeholder="Quận/Huyện..."
                  value={orderForm.district || ""}
                  onChange={(e) => {
                    const newDistrict = e.target.value;
                    const newShipping = [
                      orderForm.address,
                      orderForm.ward,
                      newDistrict,
                      orderForm.city,
                    ]
                      .filter(Boolean)
                      .join(", ");
                    handleFormChange("district", newDistrict);
                    handleFormChange("shippingAddress", newShipping);
                  }}
                  onFocus={(e) => (e.target.style.borderColor = colors.primary)}
                  onBlur={(e) => (e.target.style.borderColor = colors.border)}
                />

                {/* City */}
                <input
                  type="text"
                  style={{ ...inputStyle, marginTop: "10px" }}
                  placeholder="Tỉnh/Thành phố..."
                  value={orderForm.city || ""}
                  onChange={(e) => {
                    const newCity = e.target.value;
                    const newShipping = [
                      orderForm.address,
                      orderForm.ward,
                      orderForm.district,
                      newCity,
                    ]
                      .filter(Boolean)
                      .join(", ");
                    handleFormChange("city", newCity);
                    handleFormChange("shippingAddress", newShipping);
                  }}
                  onFocus={(e) => (e.target.style.borderColor = colors.primary)}
                  onBlur={(e) => (e.target.style.borderColor = colors.border)}
                />
              </div>

              <div style={formGroupStyle}>
                <label style={labelStyle}>
                  Số điện thoại <span style={{ color: colors.danger }}>*</span>
                </label>
                <input
                  type="tel"
                  style={inputStyle}
                  placeholder="Nhập số điện thoại..."
                  value={orderForm.phoneNumber}
                  onChange={(e) =>
                    handleFormChange("phoneNumber", e.target.value)
                  }
                  onFocus={(e) => (e.target.style.borderColor = colors.primary)}
                  onBlur={(e) => (e.target.style.borderColor = colors.border)}
                />
              </div>

              <div style={formGroupStyle}>
                <label style={labelStyle}>Phương thức thanh toán</label>
                <div style={paymentMethodsStyle}>
                  <div
                    style={paymentOptionStyle(
                      orderForm.paymentMethod === "COD"
                    )}
                    onClick={() => handleFormChange("paymentMethod", "COD")}
                    onMouseEnter={(e) => {
                      if (orderForm.paymentMethod !== "COD") {
                        e.currentTarget.style.borderColor = colors.primary;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (orderForm.paymentMethod !== "COD") {
                        e.currentTarget.style.borderColor = colors.border;
                      }
                    }}
                  >
                    <div style={paymentIconStyle}>💵</div>
                    <div
                      style={paymentTextStyle(
                        orderForm.paymentMethod === "COD"
                      )}
                    >
                      Thanh toán COD
                    </div>
                  </div>
                  <div
                    style={paymentOptionStyle(
                      orderForm.paymentMethod === "ONLINE"
                    )}
                    onClick={() => handleFormChange("paymentMethod", "ONLINE")}
                    onMouseEnter={(e) => {
                      if (orderForm.paymentMethod !== "ONLINE") {
                        e.currentTarget.style.borderColor = colors.primary;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (orderForm.paymentMethod !== "ONLINE") {
                        e.currentTarget.style.borderColor = colors.border;
                      }
                    }}
                  >
                    <div style={paymentIconStyle}>💳</div>
                    <div
                      style={paymentTextStyle(
                        orderForm.paymentMethod === "ONLINE"
                      )}
                    >
                      Thanh toán Online
                    </div>
                  </div>
                </div>
              </div>

              <div style={formGroupStyle}>
                <label style={labelStyle}>Ghi chú (tùy chọn)</label>
                <textarea
                  style={textareaStyle}
                  placeholder="Nhập ghi chú cho đơn hàng..."
                  value={orderForm.notes}
                  onChange={(e) => handleFormChange("notes", e.target.value)}
                  onFocus={(e) => (e.target.style.borderColor = colors.primary)}
                  onBlur={(e) => (e.target.style.borderColor = colors.border)}
                />
              </div>

              <div style={popupActionsStyle}>
                <button
                  style={btnCancelStyle}
                  onClick={closeOrderPopup}
                  disabled={loading}
                  onMouseEnter={(e) =>
                    !loading &&
                    (e.target.style.backgroundColor = colors.background)
                  }
                  onMouseLeave={(e) =>
                    !loading && (e.target.style.backgroundColor = colors.white)
                  }
                >
                  Hủy
                </button>
                <button
                  style={{
                    ...btnConfirmStyle,
                    ...(loading ? disabledStyle : {}),
                  }}
                  onClick={createOrder}
                  disabled={loading}
                  onMouseEnter={(e) =>
                    !loading &&
                    (e.target.style.backgroundColor = colors.successHover)
                  }
                  onMouseLeave={(e) =>
                    !loading &&
                    (e.target.style.backgroundColor = colors.success)
                  }
                >
                  {loading ? "Đang xử lý..." : "Xác nhận đặt hàng"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
