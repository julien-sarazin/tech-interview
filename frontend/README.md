# Healthcare Frontend Dashboard

An Angular-based dashboard for healthcare professionals to manage ECG alerts and patient monitoring.

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Angular CLI** (v17 or higher)

### Installation

1. **Clone and navigate to frontend directory**
   ```bash
   cd frontend/
   ```

2. **Install Angular CLI globally** (if not already installed)
   ```bash
   npm install -g @angular/cli@17
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm start
   # or
   ng serve
   ```

5. **Open your browser**
   
   Navigate to: **http://localhost:9200**

The application will automatically reload when you make changes to the source files.

## 🛠️ Available Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start development server on port 9200 |
| `npm run build` | Build the project for production |
| `npm run build:prod` | Build with production configuration |
| `npm run watch` | Build and watch for changes |
| `npm run test` | Run unit tests via Karma |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run e2e` | Run end-to-end tests via Protractor |
| `npm run lint` | Run Angular linter |
| `npm run analyze` | Analyze bundle size |

## 🏗️ Project Structure

```
src/
├── app/
│   ├── alerts/                 # Alert management components
│   │   ├── alerts.component.ts
│   │   ├── alerts.component.html
│   │   └── alerts.component.css
│   ├── models/                 # TypeScript interfaces
│   │   └── alert.model.ts
│   ├── services/               # Angular services
│   │   └── alert.service.ts
│   ├── app.component.ts        # Root component
│   ├── app.module.ts           # Root module
│   └── app-routing.module.ts   # Routing configuration
├── assets/                     # Static assets
├── environments/               # Environment configurations
│   ├── environment.ts          # Development environment
│   └── environment.prod.ts     # Production environment
├── styles.css                  # Global styles
├── index.html                  # Main HTML file
└── main.ts                     # Application bootstrap
```

## ⚙️ Configuration

### Environment Variables

**Development (`src/environments/environment.ts`):**
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:9009/api',
  appName: 'Healthcare Monitor',
  version: '1.0.0'
};
```

**Production (`src/environments/environment.prod.ts`):**
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://api.healthcare.local/api',
  appName: 'Healthcare Monitor',
  version: '1.0.0'
};
```

### Angular Configuration

**angular.json** - Key configurations:
- Build optimization for production
- Development server proxy settings
- Testing configurations
- Linting rules

## 🎨 Features

### Alert Management Dashboard
- **Real-time Alert List**: View all ECG alerts with live updates
- **Status Filtering**: Filter alerts by status (pending, reviewed, escalated)
- **Severity Indicators**: Color-coded severity levels (low, medium, high, critical)
- **Doctor Actions**: Mark alerts as reviewed or escalate them
- **Patient Information**: Display patient details and alert messages
- **Time Tracking**: Show elapsed time since alert creation

### UI Components
- **Material Design**: Professional healthcare-appropriate interface
- **Responsive Layout**: Works on desktop, tablet, and mobile devices
- **Accessibility**: WCAG 2.1 compliant interface
- **Real-time Updates**: Live data synchronization with backend
- **Error Handling**: User-friendly error messages and retry mechanisms

### Navigation
- **Single Page Application**: Fast navigation without page reloads
- **Clean URLs**: SEO-friendly routing structure
- **Breadcrumbs**: Easy navigation for complex workflows

## 🔧 Development

### Adding New Components

```bash
# Generate a new component
ng generate component component-name

# Generate a new service
ng generate service services/service-name

# Generate a new module
ng generate module module-name
```

### Code Style

**TypeScript Style Guide:**
- Use TypeScript strict mode
- Implement proper typing for all variables
- Follow Angular style guide conventions
- Use meaningful variable and function names

**HTML Template Guidelines:**
- Use Angular Material components
- Implement proper accessibility attributes
- Follow semantic HTML structure
- Use Angular best practices for data binding

**CSS Guidelines:**
- Use component-scoped styles
- Follow BEM methodology for class naming
- Implement responsive design principles
- Use CSS custom properties for theming

### State Management

**Service-based State:**
```typescript
// alert.service.ts
@Injectable({
  providedIn: 'root'
})
export class AlertService {
  private alertsSubject = new BehaviorSubject<Alert[]>([]);
  public alerts$ = this.alertsSubject.asObservable();
  
  // Methods for managing state
}
```

### HTTP Communication

**API Integration:**
```typescript
// Example API call
getAlerts(): Observable<Alert[]> {
  return this.http.get<Alert[]>(`${this.apiUrl}/alerts`).pipe(
    tap(alerts => this.alertsSubject.next(alerts)),
    catchError(this.handleError)
  );
}
```

## 🧪 Testing

### Unit Testing

**Running Tests:**
```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

**Writing Tests:**
```typescript
// alert.component.spec.ts
describe('AlertsComponent', () => {
  let component: AlertsComponent;
  let fixture: ComponentFixture<AlertsComponent>;
  let service: AlertService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AlertsComponent ],
      providers: [ AlertService ]
    }).compileComponents();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
```

### E2E Testing

**Running E2E Tests:**
```bash
npm run e2e
```

**Writing E2E Tests:**
```typescript
// app.e2e-spec.ts
describe('Healthcare App', () => {
  it('should display alert dashboard', () => {
    browser.get('/alerts');
    expect(element(by.css('app-alerts h1')).getText())
      .toEqual('ECG Alert Management');
  });
});
```

## 📱 Responsive Design

### Breakpoints
```css
/* Mobile First Approach */
@media (max-width: 768px) {
  .alerts-grid {
    grid-template-columns: 1fr;
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  .alerts-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1025px) {
  .alerts-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

### Mobile Optimization
- Touch-friendly interface elements
- Optimized performance for mobile devices
- Progressive Web App (PWA) capabilities
- Offline functionality for critical features

## 🎯 Performance

### Build Optimization

**Production Build:**
```bash
ng build --prod
```

**Bundle Analysis:**
```bash
ng build --prod --stats-json
npx webpack-bundle-analyzer dist/stats.json
```

### Performance Features
- **Lazy Loading**: Route-based code splitting
- **OnPush Change Detection**: Optimized change detection
- **TrackBy Functions**: Efficient list rendering
- **Service Workers**: Caching and offline support
- **Image Optimization**: Responsive images and lazy loading

### Optimization Techniques
```typescript
// Lazy loading example
const routes: Routes = [
  {
    path: 'reports',
    loadChildren: () => import('./reports/reports.module').then(m => m.ReportsModule)
  }
];

// TrackBy function for efficient rendering
trackByAlertId(index: number, alert: Alert): string {
  return alert.id;
}
```

## 🐳 Docker Support

### Dockerfile
```dockerfile
# Multi-stage build
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build:prod

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Nginx Configuration
```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;
    
    # Angular routing support
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # API proxy
    location /api {
        proxy_pass http://backend:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## 🚀 Deployment

### Development Deployment
```bash
ng serve --host 0.0.0.0 --port 9200
```

### Production Build
```bash
ng build --prod --aot --output-hashing=all
```

### Static Hosting
```bash
# Deploy to AWS S3
aws s3 sync dist/ s3://your-bucket-name --delete

# Deploy to Netlify
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Kubernetes Deployment
```bash
# Build and push Docker image
docker build -t healthcare-frontend .
docker push your-registry/healthcare-frontend

# Deploy to Kubernetes
kubectl apply -f ../k8s/deployment-frontend.yaml
```

## 🔐 Security

### HIPAA Compliance
- **Data Encryption**: All communications use HTTPS/TLS
- **Session Management**: Secure session handling
- **Access Control**: Role-based access implementation
- **Audit Logging**: User action tracking
- **Data Sanitization**: XSS prevention and input validation

### Security Best Practices
```typescript
// XSS Prevention
import { DomSanitizer } from '@angular/platform-browser';

// CSRF Protection
import { HttpClientXsrfModule } from '@angular/common/http';

// Content Security Policy
// Implement in index.html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; script-src 'self'">
```

## 🌐 Internationalization (i18n)

### Setup
```bash
ng add @angular/localize
ng extract-i18n
```

### Configuration
```typescript
// app.module.ts
import { registerLocaleData } from '@angular/common';
import localeEn from '@angular/common/locales/en';

registerLocaleData(localeEn);
```

## 📊 Analytics

### Google Analytics
```typescript
// analytics.service.ts
declare let gtag: Function;

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {
  constructor() {
    gtag('config', 'GA_TRACKING_ID');
  }
  
  trackEvent(action: string, category: string) {
    gtag('event', action, {
      event_category: category
    });
  }
}
```

## ⚠️ Troubleshooting

### Common Issues

**Node Module Issues:**
```bash
# Clear npm cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**Angular CLI Issues:**
```bash
# Update Angular CLI
npm uninstall -g @angular/cli
npm install -g @angular/cli@latest
```

**Port Already in Use:**
```bash
# Kill process on port 9200
lsof -ti:9200 | xargs kill -9
```

**Build Errors:**
```bash
# Clear Angular cache
rm -rf .angular/cache
ng build --no-cache
```

### Debugging

**Development Tools:**
- Use Angular DevTools browser extension
- Enable source maps for debugging
- Use Chrome DevTools for performance profiling
- Implement proper error handling and logging

**Debug Configuration:**
```typescript
// Enable debug mode
import { enableProdMode } from '@angular/core';

if (!environment.production) {
  // Development debugging enabled
} else {
  enableProdMode();
}
```

## 📖 Additional Resources

- [Angular Documentation](https://angular.io/docs)
- [Angular Material](https://material.angular.io/)
- [RxJS Documentation](https://rxjs.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Angular Style Guide](https://angular.io/guide/styleguide)

## 🤝 Contributing

1. Follow Angular style guide conventions
2. Write comprehensive tests for new features
3. Use semantic commit messages
4. Update documentation for new features
5. Ensure accessibility compliance

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
