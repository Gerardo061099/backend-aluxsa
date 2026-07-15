// ============================================
// AUTH-HELPER.JS
// Biblioteca reutilizable para manejar autenticación
// ============================================

/**
 * Objeto global para manejar autenticación
 */
export const AuthHelper = {
  // Almacenamiento del usuario actual
  currentUser: null,

  // Callbacks
  onAuthChange: null,

  /**
   * Inicializar - llamar al cargar la página
   */
  async init() {
    await this.checkAuth();
  },

  /**
   * Verificar si hay sesión activa
   */
  async checkAuth() {
    try {
      const response = await fetch("http://localhost:4000/me");
      const data = await response.json();
      console.log(data);
      if (data.authenticated) {
        this.currentUser = data.user;
        if (this.onAuthChange) {
          this.onAuthChange(true, this.currentUser);
        }
        return true;
      } else {
        this.currentUser = null;
        if (this.onAuthChange) {
          this.onAuthChange(false, null);
        }
        return false;
      }
    } catch (error) {
      console.error("Error al verificar autenticación:", error);
      return false;
    }
  },

  /**
   * Obtener usuario actual
   */
  getUser() {
    return this.currentUser;
  },

  /**
   * Verificar si está autenticado
   */
  isAuthenticated() {
    return this.currentUser !== null;
  },

  /**
   * Obtener nombre completo del usuario
   */
  getUserName() {
    return this.currentUser?.nombreCompleto || "Usuario";
  },

  /**
   * Obtener email del usuario
   */
  getUserEmail() {
    return this.currentUser?.email || "";
  },

  /**
   * Verificar si tiene un permiso específico
   */
  hasPermission(permission) {
    return this.currentUser?.permissions?.includes(permission) || false;
  },

  /**
   * Verificar si tiene un rol específico
   */
  hasRole(role) {
    return this.currentUser?.role === role;
  },

  /**
   * Verificar múltiples permisos (AND - todos necesarios)
   */
  hasAllPermissions(permissions) {
    if (!this.currentUser) return false;
    return permissions.every((p) => this.hasPermission(p));
  },

  /**
   * Verificar múltiples permisos (OR - al menos uno)
   */
  hasAnyPermission(permissions) {
    if (!this.currentUser) return false;
    return permissions.some((p) => this.hasPermission(p));
  },

  /**
   * Obtener todos los permisos del usuario
   */
  getPermissions() {
    return this.currentUser?.permissions || [];
  },

  /**
   * Obtener rol del usuario
   */
  getRole() {
    return this.currentUser?.role || null;
  },

  /**
   * Login
   */
  async login(email, password) {
    try {
      const response = await fetch("/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        this.currentUser = data.user;
        if (this.onAuthChange) {
          this.onAuthChange(true, this.currentUser);
        }
        return { success: true, user: data.user };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      console.error("Error en login:", error);
      return { success: false, error: "Error de conexión" };
    }
  },

  /**
   * Logout
   */
  async logout() {
    try {
      const response = await fetch("/auth/logout", {
        method: "POST",
      });

      if (response.ok) {
        this.currentUser = null;
        if (this.onAuthChange) {
          this.onAuthChange(false, null);
        }
        return { success: true };
      } else {
        return { success: false, error: "Error al cerrar sesión" };
      }
    } catch (error) {
      console.error("Error en logout:", error);
      return { success: false, error: "Error de conexión" };
    }
  },

  /**
   * Redirigir si no está autenticado
   */
  requireAuth(redirectUrl = "/login") {
    if (!this.isAuthenticated()) {
      window.location.href = redirectUrl;
      return false;
    }
    return true;
  },

  /**
   * Redirigir si no tiene permiso
   */
  requirePermission(permission, redirectUrl = "/") {
    if (!this.hasPermission(permission)) {
      alert(`No tienes permiso: ${permission}`);
      window.location.href = redirectUrl;
      return false;
    }
    return true;
  },

  /**
   * Redirigir si no tiene rol
   */
  requireRole(role, redirectUrl = "/") {
    if (!this.hasRole(role)) {
      alert(`Requiere rol: ${role}`);
      window.location.href = redirectUrl;
      return false;
    }
    return true;
  },

  /**
   * Obtener iniciales del nombre
   */
  getInitials() {
    const name = this.getUserName();
    const names = name.split(" ");
    if (names.length >= 2) {
      return names[0][0] + names[1][0];
    }
    return name[0] || "U";
  },

  /**
   * Mostrar/ocultar elemento según permiso
   */
  showIfHasPermission(elementId, permission) {
    const element = document.getElementById(elementId);
    if (element) {
      element.style.display = this.hasPermission(permission) ? "block" : "none";
    }
  },

  /**
   * Mostrar/ocultar elemento según rol
   */
  showIfHasRole(elementId, role) {
    const element = document.getElementById(elementId);
    if (element) {
      element.style.display = this.hasRole(role) ? "block" : "none";
    }
  },

  /**
   * Deshabilitar elemento si no tiene permiso
   */
  disableIfNoPermission(elementId, permission) {
    const element = document.getElementById(elementId);
    if (element) {
      element.disabled = !this.hasPermission(permission);
    }
  },

  /**
   * Hacer petición autenticada (con manejo de errores)
   */
  async fetchAuthenticated(url, options = {}) {
    try {
      const response = await fetch(url, options);
      const data = await response.json();

      if (response.status === 401) {
        // Sesión expirada
        alert("Tu sesión ha expirado. Por favor inicia sesión de nuevo.");
        window.location.href = "/login";
        return null;
      }

      if (response.status === 403) {
        // Sin permisos
        alert("No tienes permiso para realizar esta acción");
        return null;
      }

      if (!response.ok) {
        throw new Error(data.error || "Error en la petición");
      }

      return data;
    } catch (error) {
      console.error("Error en petición:", error);
      throw error;
    }
  },

  /**
   * Registrar callback para cambios de autenticación
   */
  onChange(callback) {
    this.onAuthChange = callback;
  },
};

// ============================================
// COMPONENTES UI REUTILIZABLES
// ============================================

/**
 * Renderizar navbar con información del usuario
 */
AuthHelper.renderNavbar = function (navbarId) {
  const navbar = document.getElementById(navbarId);
  if (!navbar) return;

  if (this.isAuthenticated()) {
    const user = this.getUser();
    navbar.innerHTML = `
            <div class="navbar-brand">Mi App</div>
            <div class="navbar-user">
                <span class="user-avatar">${this.getInitials()}</span>
                <span class="user-name">${user.nombre}</span>
                <button onclick="AuthHelper.logout().then(() => window.location.href='/login')">
                    Cerrar Sesión
                </button>
            </div>
        `;
  } else {
    navbar.innerHTML = `
            <div class="navbar-brand">Mi App</div>
            <a href="/login">Iniciar Sesión</a>
        `;
  }
};

/**
 * Renderizar información del usuario
 */
AuthHelper.renderUserInfo = function (containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (this.isAuthenticated()) {
    const user = this.getUser();
    container.innerHTML = `
            <div class="user-card">
                <h2>${user.nombreCompleto}</h2>
                <p>${user.email}</p>
                <p>Rol: <strong>${user.role}</strong></p>
                <div class="permissions">
                    ${user.permissions.map((p) => `<span class="badge">${p}</span>`).join("")}
                </div>
            </div>
        `;
  } else {
    container.innerHTML = "<p>No autenticado</p>";
  }
};

/**
 * Renderizar lista de permisos
 */
AuthHelper.renderPermissions = function (containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const permissions = this.getPermissions();
  container.innerHTML = permissions
    .map((p) => `<span class="permission-badge">${p}</span>`)
    .join("");
};

// ============================================
// UTILIDADES DE DEBUG
// ============================================

AuthHelper.debug = {
  /**
   * Mostrar toda la información del usuario en consola
   */
  logUserInfo() {
    console.group("🔐 Información de Autenticación");
    console.log("Autenticado:", AuthHelper.isAuthenticated());
    console.log("Usuario:", AuthHelper.getUser());
    console.log("Nombre:", AuthHelper.getUserName());
    console.log("Email:", AuthHelper.getUserEmail());
    console.log("Rol:", AuthHelper.getRole());
    console.log("Permisos:", AuthHelper.getPermissions());
    console.groupEnd();
  },

  /**
   * Probar permisos
   */
  testPermission(permission) {
    const has = AuthHelper.hasPermission(permission);
    console.log(`Permiso "${permission}": ${has ? "✅ Sí" : "❌ No"}`);
    return has;
  },

  /**
   * Probar rol
   */
  testRole(role) {
    const has = AuthHelper.hasRole(role);
    console.log(`Rol "${role}": ${has ? "✅ Sí" : "❌ No"}`);
    return has;
  },
};

// ============================================
// EXPORTAR (si usas módulos)
// ============================================
// export default AuthHelper;

// Si no usas módulos, AuthHelper estará disponible globalmente

export default AuthHelper;
