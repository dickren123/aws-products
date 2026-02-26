# AWS Products Guide

A comprehensive guide to AWS products and services with features, use cases, and pricing information.

## Features

- 📦 12+ AWS products across multiple categories
- 🔍 Search functionality
- 🏷️ Category filtering
- 💰 Pricing information
- 🎯 Use cases and key features
- 📱 Responsive design

## Categories

- **Compute**: EC2, Lambda, ECS, EKS
- **Storage**: S3
- **Database**: RDS, DynamoDB
- **Networking**: VPC, CloudFront
- **AI & ML**: SageMaker, Bedrock
- **Application Integration**: SNS
- **Containers**: ECS, EKS

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Hosting**: Vercel
- **Data**: JSON file (easy to update)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Updating Products

Edit `data/products.json` to add new AWS products or update existing ones.

### Product Data Structure

```json
{
  "id": 1,
  "name": "Product Name",
  "fullName": "Full Product Name",
  "category": "Category",
  "description": "Description",
  "icon": "🔥",
  "features": ["Feature 1", "Feature 2"],
  "useCases": ["Use case 1", "Use case 2"],
  "pricing": "Pricing info",
  "link": "https://aws.amazon.com/..."
}
```

## Deployment

Automatically deployed to Vercel on every push to the `main` branch.

## Contributing

Feel free to submit PRs to add new products or update existing information!

## License

MIT
