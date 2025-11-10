import { useState, useEffect } from "react";
import axiosClient from "../api/axiosClient";

export default function OrderPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedOrders, setSelectedOrders] = useState([]);
  const [confirmingOrders, setConfirmingOrders] = useState(false);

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
    warning: "#F59E0B",
    danger: "#EF4444",
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);

    if (!token) {
      return;
    }

    loadOrders();
  }, []);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const res = await axiosClient.get("/api/orders");
      setOrders(res.data?.result || []);
      setSelectedOrders([]);
    } catch (error) {
      console.error("Lỗi tải đơn hàng:", error);
      alert("Không thể tải danh sách đơn hàng!");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOrder = (orderId) => {
    setSelectedOrders((prev) => {
      if (prev.includes(orderId)) {
        return prev.filter((id) => id !== orderId);
      } else {
        return [...prev, orderId];
      }
    });
  };

  const handleSelectAll = () => {
    const pendingOrders = orders.filter((order) => order.status === "PENDING");
    if (selectedOrders.length === pendingOrders.length) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(pendingOrders.map((order) => order.id));
    }
  };

  const confirmSelectedOrders = async () => {
    if (selectedOrders.length === 0) {
      alert("Vui lòng chọn ít nhất một đơn hàng để xác nhận!");
      return;
    }

    // eslint-disable-next-line no-restricted-globals
    if (
      !window.confirm(
        `Bạn có chắc muốn xác nhận ${selectedOrders.length} đơn hàng?`
      )
    ) {
      return;
    }

    setConfirmingOrders(true);
    let successCount = 0;
    let failCount = 0;

    for (const orderId of selectedOrders) {
      try {
        await axiosClient.post(`/api/orders/${orderId}/confirm-cod`);
        successCount++;
      } catch (error) {
        console.error(`Lỗi xác nhận đơn hàng ${orderId}:`, error);
        failCount++;
      }
    }

    setConfirmingOrders(false);

    if (failCount === 0) {
      alert(`✅ Đã xác nhận thành công ${successCount} đơn hàng!`);
    } else {
      alert(
        `Xác nhận hoàn tất:\n✅ Thành công: ${successCount}\n❌ Thất bại: ${failCount}`
      );
    }

    await loadOrders();
  };

  const goBack = () => {
    window.location.href = "/products";
  };

  const goToLogin = () => {
    window.location.href = "/login";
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
    maxWidth: "1000px",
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
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "30px 20px",
  };

  const actionsCardStyle = {
    backgroundColor: colors.white,
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.06)",
    marginBottom: "30px",
  };

  const actionRowStyle = {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
    alignItems: "center",
    marginBottom: "16px",
  };

  const buttonBaseStyle = {
    padding: "12px 24px",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s",
  };

  const btnConfirmStyle = {
    ...buttonBaseStyle,
    backgroundColor: colors.success,
    color: colors.white,
  };

  const btnRefreshStyle = {
    ...buttonBaseStyle,
    backgroundColor: colors.primary,
    color: colors.white,
  };

  const btnSelectAllStyle = {
    ...buttonBaseStyle,
    backgroundColor: colors.white,
    color: colors.text,
    border: `1px solid ${colors.border}`,
  };

  const btnLoginStyle = {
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

  const orderCardStyle = (isSelected) => ({
    backgroundColor: colors.white,
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.06)",
    marginBottom: "16px",
    border: isSelected
      ? `2px solid ${colors.primary}`
      : `1px solid ${colors.border}`,
    transition: "all 0.2s",
  });

  const orderHeaderStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
    paddingBottom: "16px",
    borderBottom: `1px solid ${colors.border}`,
  };

  const orderHeaderLeftStyle = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  };

  const checkboxStyle = {
    width: "20px",
    height: "20px",
    cursor: "pointer",
  };

  const orderIdStyle = {
    fontSize: "16px",
    fontWeight: "600",
    color: colors.text,
  };

  const statusBadgeStyle = (status) => ({
    padding: "6px 12px",
    borderRadius: "6px",
    fontSize: "13px",
    fontWeight: "500",
    backgroundColor:
      status === "CONFIRMED"
        ? "#D1FAE5"
        : status === "PENDING"
        ? "#FEF3C7"
        : "#E5E7EB",
    color:
      status === "CONFIRMED"
        ? "#065F46"
        : status === "PENDING"
        ? "#92400E"
        : "#6B7280",
  });

  const orderDetailStyle = {
    fontSize: "14px",
    color: colors.textLight,
    marginBottom: "8px",
  };

  const emptyStateStyle = {
    textAlign: "center",
    padding: "60px 20px",
    backgroundColor: colors.white,
    borderRadius: "12px",
    color: colors.textLight,
  };

  const emptyIconStyle = {
    fontSize: "80px",
    marginBottom: "20px",
  };

  const selectedCountStyle = {
    fontSize: "14px",
    color: colors.textLight,
    fontWeight: "500",
  };

  const disabledStyle = {
    opacity: 0.5,
    cursor: "not-allowed",
  };

  const pendingOrders = orders.filter((order) => order.status === "PENDING");

  return (
    <div style={pageStyle}>
      <header style={headerStyle}>
        <div style={headerContentStyle}>
          <h1 style={headerTitleStyle}>
            <span>📦</span> Quản lý đơn hàng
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
            ← Về trang chủ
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
              Bạn cần đăng nhập để xem đơn hàng
            </p>
            <button
              style={btnLoginStyle}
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
        ) : (
          <>
            <div style={actionsCardStyle}>
              <div style={actionRowStyle}>
                {/* <button
                  style={{
                    ...btnConfirmStyle,
                    ...(confirmingOrders || selectedOrders.length === 0
                      ? disabledStyle
                      : {}),
                  }}
                  onClick={confirmSelectedOrders}
                  disabled={confirmingOrders || selectedOrders.length === 0}
                  onMouseEnter={(e) =>
                    !confirmingOrders &&
                    selectedOrders.length > 0 &&
                    (e.target.style.backgroundColor = colors.successHover)
                  }
                  onMouseLeave={(e) =>
                    !confirmingOrders &&
                    selectedOrders.length > 0 &&
                    (e.target.style.backgroundColor = colors.success)
                  }
                >
                  {confirmingOrders
                    ? "⏳ Đang xử lý..."
                    : "✅ Xác nhận đơn đã chọn"}
                </button> */}
                {/* <button
                  style={{
                    ...btnSelectAllStyle,
                    ...(loading || pendingOrders.length === 0
                      ? disabledStyle
                      : {}),
                  }}
                  onClick={handleSelectAll}
                  disabled={loading || pendingOrders.length === 0}
                  onMouseEnter={(e) =>
                    !loading &&
                    pendingOrders.length > 0 &&
                    (e.target.style.backgroundColor = colors.background)
                  }
                  onMouseLeave={(e) =>
                    !loading &&
                    pendingOrders.length > 0 &&
                    (e.target.style.backgroundColor = colors.white)
                  }
                >
                  {selectedOrders.length === pendingOrders.length &&
                  pendingOrders.length > 0
                    ? "❌ Bỏ chọn tất cả"
                    : "✔️ Chọn tất cả đơn chờ"}
                </button> */}
                <button
                  style={{
                    ...btnRefreshStyle,
                    ...(loading ? disabledStyle : {}),
                  }}
                  onClick={loadOrders}
                  disabled={loading}
                  onMouseEnter={(e) =>
                    !loading &&
                    (e.target.style.backgroundColor = colors.primaryHover)
                  }
                  onMouseLeave={(e) =>
                    !loading &&
                    (e.target.style.backgroundColor = colors.primary)
                  }
                >
                  🔄 Làm mới
                </button>
              </div>
              <div style={selectedCountStyle}>
                Đã chọn: {selectedOrders.length} / {pendingOrders.length} đơn
                chờ xác nhận
              </div>
            </div>

            {loading ? (
              <div style={emptyStateStyle}>
                <div style={emptyIconStyle}>⏳</div>
                <h3 style={{ fontSize: "20px", marginBottom: "10px" }}>
                  Đang tải...
                </h3>
              </div>
            ) : orders.length === 0 ? (
              <div style={emptyStateStyle}>
                <div style={emptyIconStyle}>📦</div>
                <h3 style={{ fontSize: "20px", marginBottom: "10px" }}>
                  Chưa có đơn hàng nào
                </h3>
                <p>Hãy mua sắm và đặt hàng ngay!</p>
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  style={orderCardStyle(selectedOrders.includes(order.id))}
                >
                  <div style={orderHeaderStyle}>
                    <div style={orderHeaderLeftStyle}>
                      {/* {order.status === "PENDING" && (
                        // <input
                        //   type="checkbox"
                        //   style={checkboxStyle}
                        //   checked={selectedOrders.includes(order.id)}
                        //   onChange={() => handleSelectOrder(order.id)}
                        // />
                      )} */}
                      <div style={orderIdStyle}>Đơn hàng #{order.id}</div>
                    </div>
                    <div style={statusBadgeStyle(order.status)}>
                      {order.status === "CONFIRMED"
                        ? "Đã xác nhận"
                        : order.status === "PENDING"
                        ? "Chờ xác nhận"
                        : "Đang xử lý"}
                    </div>
                  </div>
                  <div style={orderDetailStyle}>
                    <strong>Địa chỉ:</strong> {order.shippingAddress || "N/A"}
                  </div>
                  <div style={orderDetailStyle}>
                    <strong>Thanh toán:</strong> {order.paymentMethod || "N/A"}
                  </div>
                  <div style={orderDetailStyle}>
                    <strong>Ghi chú:</strong> {order.notes || "Không có"}
                  </div>
                  <div
                    style={{
                      ...orderDetailStyle,
                      fontSize: "16px",
                      fontWeight: "600",
                      color: colors.primary,
                      marginTop: "12px",
                    }}
                  >
                    Tổng tiền: {order.totalAmount?.toLocaleString("vi-VN") || 0}{" "}
                    ₫
                  </div>
                </div>
              ))
            )}
          </>
        )}
      </div>
    </div>
  );
}
