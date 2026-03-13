
// ===== NovaForge Preview Guard =====
const IS_PREVIEW = window.location.protocol === "about:";
if (IS_PREVIEW) {
  console.warn("Preview mode active: backend calls disabled");
}

/*
        // Basic Database Schema (example for a PostgreSQL-like database)

        // Table: users
        // Stores user authentication and profile information
        CREATE TABLE users (
            id SERIAL PRIMARY KEY,
            username VARCHAR(255) UNIQUE NOT NULL,
            email VARCHAR(255) UNIQUE NOT NULL,
            password_hash VARCHAR(255) NOT NULL, -- Hashed password
            full_name VARCHAR(255),
            address TEXT,
            phone_number VARCHAR(20),
            is_admin BOOLEAN DEFAULT FALSE,
            created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        );

        // Table: products
        // Stores details about each product
        CREATE TABLE products (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            description TEXT,
            price DECIMAL(10, 2) NOT NULL,
            category VARCHAR(100),
            image_url TEXT,
            stock_quantity INTEGER NOT NULL DEFAULT 0,
            created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        );

        // Table: orders
        // Stores order information
        CREATE TABLE orders (
            id SERIAL PRIMARY KEY,
            user_id INTEGER NOT NULL REFERENCES users(id),
            order_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
            total_amount DECIMAL(10, 2) NOT NULL,
            status VARCHAR(50) NOT NULL DEFAULT 'Pending', -- e.g., 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'
            shipping_address TEXT,
            created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        );

        // Table: order_items
        // Stores individual items within an order
        CREATE TABLE order_items (
            id SERIAL PRIMARY KEY,
            order_id INTEGER NOT NULL REFERENCES orders(id),
            product_id INTEGER NOT NULL REFERENCES products(id),
            quantity INTEGER NOT NULL,
            price_at_purchase DECIMAL(10, 2) NOT NULL, -- Price when item was added to order
            created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        );

        // Table: wishlists
        // Stores products added to a user's wishlist
        CREATE TABLE wishlists (
            id SERIAL PRIMARY KEY,
            user_id INTEGER NOT NULL REFERENCES users(id),
            product_id INTEGER NOT NULL REFERENCES products(id),
            created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
            UNIQUE (user_id, product_id) -- A user can only add a product to their wishlist once
        );

        // Table: cart_items (for persistent cart across sessions, if not using frontend session storage)
        CREATE TABLE cart_items (
            id SERIAL PRIMARY KEY,
            user_id INTEGER NOT NULL REFERENCES users(id),
            product_id INTEGER NOT NULL REFERENCES products(id),
            quantity INTEGER NOT NULL,
            added_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
            UNIQUE (user_id, product_id) -- A user can only have one entry for a product in their cart
        );
        */

        /*
        // Example API Routes for Authentication (Node.js/Express-like syntax)

        // Base URL: /api/auth

        // POST /api/auth/signup
        // Description: Registers a new user.
        // Request Body: { username, email, password }
        // Response: { success: true, message: 'User registered successfully', user: { id, username, email } }
        //           or { success: false, message: 'Error message' }
        // Authentication flow:
        // 1. User submits signup form.
        // 2. Frontend sends POST request to /api/auth/signup with user details.
        // 3. Backend:
        //    a. Validates input (e.g., strong password, unique email/username).
        //    b. Hashes the password.
        //    c. Stores new user in `users` table.
        //    d. Responds with success or error.

        // POST /api/auth/login
        // Description: Authenticates a user and returns a JWT token.
        // Request Body: { email, password } (or username, password)
        // Response: { success: true, token: 'JWT_TOKEN', user: { id, username, email, is_admin } }
        //           or { success: false, message: 'Invalid credentials' }
        // Authentication flow:
        // 1. User submits login form.
        // 2. Frontend sends POST request to /api/auth/login with credentials.
        // 3. Backend:
        //    a. Finds user by email/username.
        //    b. Compares provided password with hashed password in DB.
        //    c. If valid, generates a JSON Web Token (JWT) containing user info (e.g., user ID, is_admin).
        //    d. Responds with the token and basic user info.
        // 4. Frontend stores the JWT (e.g., in localStorage or http-only cookie) and uses it for subsequent authenticated requests.

        // GET /api/auth/me
        // Description: Retrieves the currently authenticated user's profile.
        // Headers: Authorization: Bearer JWT_TOKEN
        // Response: { success: true, user: { id, username, email, full_name, is_admin, ... } }
        //           or { success: false, message: 'Unauthorized' }
        // Authentication flow:
        // 1. Frontend sends GET request to /api/auth/me with the stored JWT in the Authorization header.
        // 2. Backend:
        //    a. Verifies the JWT.
        //    b. Extracts user ID from the token.
        //    c. Fetches user details from `users` table based on ID.
        //    d. Responds with user profile.

        // POST /api/auth/logout
        // Description: Invalidates user's session (optional, if using server-side sessions or token blacklisting).
        // Request Body: {} or { refreshToken }
        // Headers: Authorization: Bearer JWT_TOKEN
        // Response: { success: true, message: 'Logged out successfully' }
        // Authentication flow:
        // 1. Frontend removes the JWT from local storage.
        // 2. If using server-side sessions, a request to backend might be needed to invalidate the session.
        // 3. If using JWTs, often client-side removal is sufficient, but blacklisting can add security.

        // Middleware for protected routes:
        // On backend, any route requiring authentication (e.g., adding to cart, placing order, admin product management)
        // would have a middleware that:
        // 1. Checks for a valid JWT in the Authorization header.
        // 2. Verifies the token's signature and expiration.
        // 3. If valid, decodes the token and attaches user information (e.g., `req.user = { id, is_admin }`) to the request object.
        // 4. If invalid or missing, sends a 401 Unauthorized response.
        */


        document.addEventListener('DOMContentLoaded', () => {
            const authModal = document.getElementById('authModal');
            const productDetailModal = document.getElementById('productDetailModal');
            const loginSignupBtn = document.getElementById('loginSignupBtn');
            const authStatusText = document.getElementById('authStatusText');
            const authModalTitle = document.getElementById('authModalTitle');
            const authMessage = document.getElementById('authMessage');
            const loginForm = document.getElementById('loginForm');
            const signupForm = document.getElementById('signupForm');
            const showSignupLink = document.getElementById('showSignup');
            const showLoginLink = document.getElementById('showLogin');
            const productGrid = document.getElementById('productGrid');
            const searchInput = document.getElementById('searchInput');
            const cartCountElem = document.getElementById('cartCount');
            const wishlistCountElem = document.getElementById('wishlistCount');

            // Global state
            let isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
            let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
            let products = []; // All products loaded from mock API

            const mockProducts = [
                {
                    id: 1,
                    name: "Apple iPhone 15 (Blue, 128 GB)",
                    description: "Dynamic Island. For when things just pop up. A new way to interact with iPhone. 48MP Main camera. For breathtaking pics. Super high-resolution photos with 2x Telephoto. Next-gen portraits with Focus and Depth Control.",
                    price: 79900,
                    originalPrice: 89900,
                    discount: "11% off",
                    category: "mobiles",
                    imageUrl: "https://rukminim1.flixcart.com/image/312/312/xif0q/mobile/k/l/f/-original-imagtc34h4aq52c8.jpeg?q=70",
                    stock: 50
                },
                {
                    id: 2,
                    name: "SAMSUNG Galaxy S23 Ultra 5G (Green, 256 GB)",
                    description: "More innovation, less footprint. Galaxy S23 Ultra comes with a striking symmetrical design. A linear camera creates a sleek aesthetic. The use of eco-conscious materials makes this the most eco-friendly smartphone.",
                    price: 124999,
                    originalPrice: 149999,
                    discount: "16% off",
                    category: "mobiles",
                    imageUrl: "https://rukminim1.flixcart.com/image/312/312/xif0q/mobile/2/s/e/-original-imagnftkwe7ghf8e.jpeg?q=70",
                    stock: 30
                },
                {
                    id: 3,
                    name: "realme C53 (Champion Gold, 64 GB)",
                    description: "Experience the realme C53, a smartphone that redefines excellence with its unparalleled features and captivating design. From its powerful camera to its seamless performance, every aspect of this device is crafted to elevate your mobile experience.",
                    price: 9999,
                    originalPrice: 10999,
                    discount: "9% off",
                    category: "mobiles",
                    imageUrl: "https://rukminim1.flixcart.com/image/312/312/xif0q/mobile/j/j/e/-original-imags37qy6sbg5qg.jpeg?q=70",
                    stock: 120
                },
                {
                    id: 4,
                    name: "Sony Bravia 108 cm (43 inch) Full HD Smart LED TV",
                    description: "Bring home the Sony Bravia Y1S Smart LED TV and get to enjoy thrilling visuals and crystal-clear audio quality. This smart LED TV features an X-Reality Pro Picture Engine for an enhanced picture quality, an X-Protection Pro for reliable durability, and Bass Reflex Speakers for rich audio.",
                    price: 34999,
                    originalPrice: 59900,
                    discount: "41% off",
                    category: "electronics",
                    imageUrl: "https://rukminim1.flixcart.com/image/312/312/xif0q/television/h/h/1/y1s-43-in-hd-ready-android-smart-led-tv-sony-original-imaghfzx5f4c4ygg.jpeg?q=70",
                    stock: 25
                },
                {
                    id: 5,
                    name: "OnePlus Buds Pro Bluetooth Headset",
                    description: "With an immersive audio experience, these OnePlus Buds Pro Bluetooth Headsets are ideal for you. Each earbud features a unique glossy coating that provides a high-quality look and feel, as well as a pleasant touch. The curved, ergonomic design provides a comfortable listening experience. ",
                    price: 9990,
                    originalPrice: 11990,
                    discount: "16% off",
                    category: "electronics",
                    imageUrl: "https://rukminim1.flixcart.com/image/312/312/kxf0jgw0/headphone/p/j/a/buds-pro-oneplus-original-imag9vdj4g72k8s4.jpeg?q=70",
                    stock: 80
                },
                {
                    id: 6,
                    name: "Canon EOS 200D II DSLR Camera EF-S18-55mm IS STM",
                    description: "The Canon EOS 200D II DSLR Camera is a powerful camera that offers high-quality imaging and a compact design. It features a 24.1 MP APS-C CMOS sensor and a DIGIC 8 image processor, enabling you to capture stunning photos and videos with excellent detail and clarity.",
                    price: 57999,
                    originalPrice: 62995,
                    discount: "7% off",
                    category: "electronics",
                    imageUrl: "https://rukminim1.flixcart.com/image/312/312/ktd9mvk0/dslr-camera/j/i/l/eos-200d-ii-dslr-camera-with-ef-s18-55mm-is-stm-lens-canon-original-imag6r6v44k5xg9e.jpeg?q=70",
                    stock: 15
                }
            ];

            // Helper to open/close modals
            function openModal(modalElem) {
                modalElem.style.display = 'flex';
                document.body.style.overflow = 'hidden'; // Prevent scrolling
            }

            function closeModal(modalElem) {
                modalElem.style.display = 'none';
                document.body.style.overflow = ''; // Restore scrolling
            }

            // Update cart/wishlist counters
            function updateCartWishlistCounts() {
                cartCountElem.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
                wishlistCountElem.textContent = wishlist.length;
                localStorage.setItem('cart', JSON.stringify(cart));
                localStorage.setItem('wishlist', JSON.stringify(wishlist));
            }

            // Update UI based on login status
            function updateAuthUI() {
                if (isLoggedIn && currentUser) {
                    authStatusText.textContent = `Hi, ${currentUser.username}`;
                    loginSignupBtn.removeEventListener('click', showLoginModal);
                    loginSignupBtn.addEventListener('click', showLogoutPrompt); // Or link to profile
                } else {
                    authStatusText.textContent = 'Login';
                    loginSignupBtn.removeEventListener('click', showLogoutPrompt);
                    loginSignupBtn.addEventListener('click', showLoginModal);
                }
            }

            // Show Login Modal handler
            function showLoginModal() {
                authModalTitle.textContent = 'Login';
                loginForm.classList.remove('hidden');
                signupForm.classList.add('hidden');
                authMessage.classList.add('hidden');
                openModal(authModal);
            }

            // Show Signup Modal handler
            function showSignupModal() {
                authModalTitle.textContent = 'Signup';
                signupForm.classList.remove('hidden');
                loginForm.classList.add('hidden');
                authMessage.classList.add('hidden');
                openModal(authModal);
            }

            function showLogoutPrompt(event) {
                event.preventDefault();
                if (confirm('Are you sure you want to logout?')) {
                    handleLogout();
                }
            }

            // Display message in auth modal
            function displayAuthMessage(message, type) {
                authMessage.textContent = message;
                authMessage.className = `modal-message ${type}`;
                authMessage.classList.remove('hidden');
            }

            // Mock Backend API calls
            const mockApi = {
                login: async (email, password) => {
                    return new Promise(resolve => {
                        setTimeout(() => {
                            if (email === 'user@example.com' && password === 'password123') {
                                resolve({ success: true, token: 'mock-jwt-token', user: { id: 1, username: 'MockUser', email } });
                            } else {
                                resolve({ success: false, message: 'Invalid email or password.' });
                            }
                        }, 1000);
                    });
                },
                signup: async (username, email, password) => {
                    return new Promise(resolve => {
                        setTimeout(() => {
                            if (email === 'user@example.com' || username === 'MockUser') {
                                resolve({ success: false, message: 'User with this email or username already exists.' });
                            } else if (password.length < 6) {
                                resolve({ success: false, message: 'Password must be at least 6 characters long.' });
                            } else {
                                resolve({ success: true, message: 'Account created successfully!', user: { id: Date.now(), username, email } });
                            }
                        }, 1000);
                    });
                },
                getProducts: async () => {
                    // Simulate a network delay
                    return new Promise(resolve => {
                        setTimeout(() => {
                            resolve({ success: true, products: mockProducts });
                        }, 500);
                    });
                }
            };


            // Handle Login
            loginForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const email = document.getElementById('loginEmail').value;
                const password = document.getElementById('loginPassword').value;

                try {
                    // In a real app, this would be `await fetch('/api/auth/login', ...)`
                    const response = await mockApi.login(email, password);

                    if (response.success) {
                        displayAuthMessage('Login successful!', 'success');
                        localStorage.setItem('token', response.token); // Store token
                        localStorage.setItem('isLoggedIn', 'true');
                        localStorage.setItem('currentUser', JSON.stringify(response.user));
                        isLoggedIn = true;
                        currentUser = response.user;
                        updateAuthUI();
                        setTimeout(() => closeModal(authModal), 1500);
                        // In a real app, fetch user-specific cart/wishlist
                    } else {
                        displayAuthMessage(response.message || 'Login failed. Please try again.', 'error');
                    }
                } catch (error) {
                    console.error('Login error:', error);
                    displayAuthMessage('An error occurred during login. Please try again later.', 'error');
                }
            });

            // Handle Signup
            signupForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const username = document.getElementById('signupUsername').value;
                const email = document.getElementById('signupEmail').value;
                const password = document.getElementById('signupPassword').value;
                const confirmPassword = document.getElementById('signupConfirmPassword').value;

                if (password !== confirmPassword) {
                    displayAuthMessage('Passwords do not match.', 'error');
                    return;
                }

                try {
                    // In a real app, this would be `await fetch('/api/auth/signup', ...)`
                    const response = await mockApi.signup(username, email, password);

                    if (response.success) {
                        displayAuthMessage('Signup successful! Please login.', 'success');
                        setTimeout(() => showLoginModal(), 1500); // Redirect to login after signup
                    } else {
                        displayAuthMessage(response.message || 'Signup failed. Please try again.', 'error');
                    }
                } catch (error) {
                    console.error('Signup error:', error);
                    displayAuthMessage('An error occurred during signup. Please try again later.', 'error');
                }
            });

            // Handle Logout
            function handleLogout() {
                localStorage.removeItem('token');
                localStorage.removeItem('isLoggedIn');
                localStorage.removeItem('currentUser');
                localStorage.removeItem('cart'); // Clear client-side cart on logout
                localStorage.removeItem('wishlist'); // Clear client-side wishlist on logout
                isLoggedIn = false;
                currentUser = null;
                cart = [];
                wishlist = [];
                updateAuthUI();
                updateCartWishlistCounts();
                alert('You have been logged out.');
                // In a real app, you might also hit a /api/auth/logout endpoint
            }


            // Render products
            function renderProducts(productsToRender) {
                productGrid.innerHTML = '';
                if (productsToRender.length === 0) {
                    productGrid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: var(--dark-grey);">No products found matching your search.</p>';
                    return;
                }
                productsToRender.forEach(product => {
                    const card = document.createElement('div');
                    card.className = 'product-card';
                    card.dataset.productId = product.id;
                    card.dataset.category = product.category;
                    card.innerHTML = `
                        <img src="${product.imageUrl}" alt="${product.name}">
                        <div class="product-card-details">
                            <h4>${product.name}</h4>
                            <p class="price">₹${product.price.toLocaleString()} <span class="original-price">₹${product.originalPrice.toLocaleString()}</span> <span class="discount">${product.discount}</span></p>
                            <div class="product-card-actions">
                                <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
                                <button class="add-to-wishlist-btn" data-id="${product.id}">Wishlist</button>
                            </div>
                        </div>
                    `;
                    productGrid.appendChild(card);
                });
            }

            // Load products
            async function loadProducts() {
                try {
                    // In a real app, this would be `await fetch('/api/products')`
                    const response = await mockApi.getProducts();
                    if (response.success) {
                        products = response.products;
                        renderProducts(products);
                    } else {
                        console.error('Failed to load products:', response.message);
                        productGrid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: var(--red);">Error loading products. Please try again.</p>';
                    }
                } catch (error) {
                    console.error('Network or parsing error:', error);
                    productGrid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: var(--red);">Failed to connect to the server. Displaying cached products (if any).</p>';
                    // Fallback to mock data directly if API fails
                    if (products.length === 0) {
                         products = mockProducts;
                         renderProducts(products);
                    }
                }
            }

            // Search functionality
            searchInput.addEventListener('input', (e) => {
                const searchTerm = e.target.value.toLowerCase();
                const filteredProducts = products.filter(product =>
                    product.name.toLowerCase().includes(searchTerm) ||
                    product.description.toLowerCase().includes(searchTerm) ||
                    product.category.toLowerCase().includes(searchTerm)
                );
                renderProducts(filteredProducts);
            });

            // Add to Cart
            productGrid.addEventListener('click', (e) => {
                if (e.target.classList.contains('add-to-cart-btn')) {
                    if (!isLoggedIn) {
                        alert('Please login to add items to your cart.');
                        showLoginModal();
                        return;
                    }
                    const productId = parseInt(e.target.dataset.id);
                    const product = products.find(p => p.id === productId);
                    if (product) {
                        const existingItem = cart.find(item => item.id === productId);
                        if (existingItem) {
                            existingItem.quantity++;
                        } else {
                            cart.push({ ...product, quantity: 1 });
                        }
                        updateCartWishlistCounts();
                        alert(`${product.name} added to cart!`);
                        // In a real app, send a request to /api/cart/add
                    }
                }
            });

            // Add to Wishlist
            productGrid.addEventListener('click', (e) => {
                if (e.target.classList.contains('add-to-wishlist-btn')) {
                    if (!isLoggedIn) {
                        alert('Please login to add items to your wishlist.');
                        showLoginModal();
                        return;
                    }
                    const productId = parseInt(e.target.dataset.id);
                    const product = products.find(p => p.id === productId);
                    if (product) {
                        if (!wishlist.some(item => item.id === productId)) {
                            wishlist.push(product);
                            updateCartWishlistCounts();
                            alert(`${product.name} added to wishlist!`);
                            // In a real app, send a request to /api/wishlist/add
                        } else {
                            alert(`${product.name} is already in your wishlist!`);
                        }
                    }
                }
            });

            // Product Detail Modal
            let currentDetailProduct = null;

            productGrid.addEventListener('click', (e) => {
                const productCard = e.target.closest('.product-card');
                // Check if the click was directly on the card, or not on an action button
                if (productCard && !e.target.classList.contains('add-to-cart-btn') && !e.target.classList.contains('add-to-wishlist-btn')) {
                    const productId = parseInt(productCard.dataset.productId);
                    const product = products.find(p => p.id === productId);

                    if (product) {
                        currentDetailProduct = product;
                        document.getElementById('detailProductImage').src = product.imageUrl;
                        document.getElementById('detailProductName').textContent = product.name;
                        document.getElementById('detailProductPrice').innerHTML = `₹${product.price.toLocaleString()} <span class="original-price">₹${product.originalPrice.toLocaleString()}</span> <span class="discount">${product.discount}</span>`;
                        document.getElementById('detailProductDescription').textContent = product.description;
                        document.getElementById('detailProductStock').textContent = product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock';

                        // Set up buttons for the detail modal
                        document.getElementById('detailAddToCartBtn').onclick = () => {
                            if (!isLoggedIn) {
                                alert('Please login to add items to your cart.');
                                showLoginModal();
                                return;
                            }
                            const existingItem = cart.find(item => item.id === product.id);
                            if (existingItem) {
                                existingItem.quantity++;
                            } else {
                                cart.push({ ...product, quantity: 1 });
                            }
                            updateCartWishlistCounts();
                            alert(`${product.name} added to cart!`);
                            closeModal(productDetailModal);
                        };

                        document.getElementById('detailAddToWishlistBtn').onclick = () => {
                             if (!isLoggedIn) {
                                alert('Please login to add items to your wishlist.');
                                showLoginModal();
                                return;
                            }
                            if (!wishlist.some(item => item.id === product.id)) {
                                wishlist.push(product);
                                updateCartWishlistCounts();
                                alert(`${product.name} added to wishlist!`);
                            } else {
                                alert(`${product.name} is already in your wishlist!`);
                            }
                            closeModal(productDetailModal);
                        };

                        openModal(productDetailModal);
                    }
                }
            });

            // Close modal events
            document.querySelectorAll('.modal .modal-close-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    closeModal(e.target.closest('.modal'));
                });
            });

            window.addEventListener('click', (e) => {
                if (e.target === authModal) {
                    closeModal(authModal);
                }
                if (e.target === productDetailModal) {
                    closeModal(productDetailModal);
                }
            });

            // Authentication Modal toggles
            loginSignupBtn.addEventListener('click', showLoginModal);
            showSignupLink.addEventListener('click', (e) => {
                e.preventDefault();
                showSignupModal();
            });
            showLoginLink.addEventListener('click', (e) => {
                e.preventDefault();
                showLoginModal();
            });

            // Initial setup
            updateAuthUI();
            updateCartWishlistCounts();
            loadProducts(); // Load products on page load
        });