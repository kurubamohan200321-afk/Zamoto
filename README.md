# Zamoto

A responsive food discovery and ordering web app built with React and Vite. Browse dishes, search restaurants and cravings, filter by cuisine, switch between delivery and pickup, and manage a live cart.

Menu data and cart state are local demo data. Checkout is a confirmation flow only and does not connect to a payment or delivery service. This is a mobile-responsive web application, not a separately packaged React Native app.

## Run locally

```bash
npm install
npm run dev
```

## Checks

```bash
npm run lint
npm run build
```

## Deploy to AWS

This is a static Vite app. For an HTTPS production site, keep the S3 bucket private and serve it through CloudFront rather than enabling public S3 website access.

1. In AWS, create an S3 bucket in your preferred region. Keep **Block all public access** enabled.
2. Create a CloudFront distribution with the S3 bucket as its origin (use the bucket origin, not the S3 website endpoint). Create an Origin Access Control, enable signed requests, and let CloudFront update the bucket policy.
3. Set the CloudFront default root object to `index.html` and set the viewer protocol policy to redirect HTTP to HTTPS.
4. Build and upload the app. Replace `YOUR_BUCKET_NAME` with the bucket name:

```bash
npm ci
npm run build
aws s3 sync dist/ s3://YOUR_BUCKET_NAME/ --exclude "index.html" --cache-control "public,max-age=31536000,immutable"
aws s3 cp dist/index.html s3://YOUR_BUCKET_NAME/index.html --cache-control "no-cache,no-store,must-revalidate" --content-type "text/html"
```

5. Invalidate the CloudFront home page after deployment. Replace `YOUR_DISTRIBUTION_ID` with the distribution ID:

```bash
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/" "/index.html"
```

Install and configure the AWS CLI locally with credentials that can upload to this bucket and create CloudFront invalidations. Never put AWS access keys in the project or commit them. Configure a custom domain and TLS certificate in CloudFront if you want to use your own domain. The current app has no client-side routes, so a custom 404-to-`index.html` fallback is not required.

Food photography loads from Unsplash and requires an internet connection.
