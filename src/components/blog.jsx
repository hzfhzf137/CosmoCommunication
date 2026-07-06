import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './navbar.jsx';
import Footer from './footer.jsx';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const blogPosts = [
    {
      id: 1,
      slug: 'bleed-lines-safety-zones-custom-packaging',
      title: 'How to Set Up Bleed Lines and Safety Zones for Custom Rigid Packaging',
      excerpt: 'Learn the essential design specifications for custom rigid mailer boxes. Understanding bleed lines and safety zones prevents costly reprinting and ensures professional results.',
      category: 'design-guide',
      author: 'Cosmo Communication',
      date: '2026-06-28',
      readTime: '8 min read',
      image: '/blog/bleed-lines.jpg',
      content: `
        <h2>Why Bleed Lines Matter in Custom Packaging Design</h2>
        <p>When designing custom rigid mailer boxes, precision is everything. Bleed lines represent the area of your design that extends beyond the final cut lines. This ensures no white borders appear on your finished boxes.</p>
        
        <h3>Standard Specifications for Custom Rigid Boxes</h3>
        <ul>
          <li><strong>Bleed Area:</strong> Typically 0.125" (3mm) beyond the cut line on all sides</li>
          <li><strong>Safety Zone:</strong> 0.25" (6mm) inward from the cut line - keep critical content here</li>
          <li><strong>Color Space:</strong> Always use CMYK, never RGB, for print</li>
          <li><strong>Resolution:</strong> Minimum 300 DPI for highest quality</li>
        </ul>
        
        <h3>Step-by-Step Process</h3>
        <ol>
          <li>Start with your final box dimensions</li>
          <li>Add 0.125" on all sides for bleed</li>
          <li>Mark a 0.25" safety zone inside the cut line</li>
          <li>Place all logos and text within the safety zone</li>
          <li>Fill the bleed area with background color to the edges</li>
        </ol>
        
        <h3>Common Design Mistakes to Avoid</h3>
        <p>Many designers make these costly errors:</p>
        <ul>
          <li>Placing critical text too close to cut edges</li>
          <li>Using RGB colors instead of CMYK</li>
          <li>Submitting low-resolution artwork</li>
          <li>Forgetting to flatten all layers before export</li>
        </ul>
        
        <p>At Cosmo Communication, we've manufactured millions of boxes for international B2B clients. Following these guidelines ensures your custom rigid mailer boxes arrive looking exactly as you envisioned them.</p>
      `,
      keywords: 'bleed lines, safety zones, custom packaging, rigid boxes, packaging design, print specifications'
    },
    {
      id: 2,
      slug: 'air-express-sea-freight-book-printing-costs',
      title: 'The Financial Difference Between Air Express and Sea Freight for Volume Book Printing',
      excerpt: 'Calculate shipping costs for bulk book orders. Understand when air express makes sense vs. sea freight, and how to maximize profitability on international printing projects.',
      category: 'logistics',
      author: 'Cosmo Communication',
      date: '2026-06-21',
      readTime: '10 min read',
      image: '/blog/shipping-costs.jpg',
      content: `
        <h2>Air Express vs. Sea Freight: A Complete Cost Analysis</h2>
        <p>For volume book printing shipped internationally, logistics represent 15-30% of total project costs. Choosing the wrong shipping method directly impacts your bottom line.</p>
        
        <h3>Air Express Shipping (DHL, FedEx, UPS)</h3>
        <ul>
          <li><strong>Transit Time:</strong> 3-5 business days</li>
          <li><strong>Cost Per Kg:</strong> $8-15 from Pakistan to US/UK</li>
          <li><strong>Best For:</strong> Emergency orders, small quantities (&lt;500 units)</li>
          <li><strong>Example:</strong> 500kg shipment = $4,000-7,500</li>
        </ul>
        
        <h3>Sea Freight via Karachi Port</h3>
        <ul>
          <li><strong>Transit Time:</strong> 15-25 days (US/UK), 10-15 days (UAE)</li>
          <li><strong>Cost Per CBM:</strong> $400-600</li>
          <li><strong>Best For:</strong> Bulk orders, planned production (&gt;2000 units)</li>
          <li><strong>Example:</strong> 10 CBM shipment = $4,000-6,000</li>
        </ul>
        
        <h3>Cost Comparison: 2000 Unit Hardcover Book Order</h3>
        <table>
          <tr>
            <th>Metric</th>
            <th>Air Express</th>
            <th>Sea Freight</th>
          </tr>
          <tr>
            <td>Weight (kg)</td>
            <td>1500</td>
            <td>1500</td>
          </tr>
          <tr>
            <td>Shipping Cost</td>
            <td>$12,000-22,500</td>
            <td>$1,500-2,500</td>
          </tr>
          <tr>
            <td>Delivery Time</td>
            <td>5 days</td>
            <td>20 days</td>
          </tr>
          <tr>
            <td>Cost Per Unit</td>
            <td>$6-11.25</td>
            <td>$0.75-1.25</td>
          </tr>
        </table>
        
        <h3>Strategic Recommendations for Independent Publishers</h3>
        <p>Consider these factors:</p>
        <ul>
          <li><strong>Order Size:</strong> Sea freight only economical above 1000 units</li>
          <li><strong>Timeline:</strong> Plan 6-8 weeks for sea freight + production</li>
          <li><strong>Storage:</strong> Factor in warehousing costs for large sea shipments</li>
          <li><strong>Currency:</strong> Book values fluctuate - lock in prices early</li>
          <li><strong>Insurance:</strong> Protect high-value shipments with cargo insurance</li>
        </ul>
        
        <p>Cosmo Communication handles all Incoterms (CIF, FOB, DDP) from Karachi Port. Our clients save 70% on shipping by choosing optimal logistics strategies.</p>
      `,
      keywords: 'sea freight, air express, shipping costs, book printing logistics, international shipping, Karachi Port'
    },
    {
      id: 3,
      slug: 'paper-density-gsm-mailer-boxes',
      title: 'Understanding Paper Density: When to Choose 250GSM vs 400GSM for Product Mailer Boxes',
      excerpt: 'Paper weight (GSM) dramatically affects box durability, shipping costs, and perceived quality. Learn when each grade is appropriate and how to balance cost with protection.',
      category: 'materials',
      author: 'Cosmo Communication',
      date: '2026-06-14',
      readTime: '7 min read',
      image: '/blog/paper-gsm.jpg',
      content: `
        <h2>What Does GSM (Grams Per Square Meter) Mean?</h2>
        <p>GSM measures the weight of paper per square meter. Higher GSM = thicker, more rigid paper. For custom rigid mailer boxes, this directly affects box durability, cost, and how your product feels in the customer's hands.</p>
        
        <h3>250 GSM Paper Characteristics</h3>
        <ul>
          <li><strong>Weight:</strong> Medium-weight, slightly stiff</li>
          <li><strong>Thickness:</strong> ~0.25mm</li>
          <li><strong>Rigidity:</strong> Moderate protection against crushing</li>
          <li><strong>Cost:</strong> $0.15-0.25 per box</li>
          <li><strong>Shipping Weight:</strong> Lighter (lowers logistics costs)</li>
          <li><strong>Best For:</strong> Lightweight e-commerce items, cosmetics, apparel</li>
        </ul>
        
        <h3>400 GSM Paper Characteristics</h3>
        <ul>
          <li><strong>Weight:</strong> Heavy-weight, very rigid</li>
          <li><strong>Thickness:</strong> ~0.40mm</li>
          <li><strong>Rigidity:</strong> Maximum crush resistance</li>
          <li><strong>Cost:</strong> $0.25-0.35 per box</li>
          <li><strong>Shipping Weight:</strong> Heavier (increases logistics costs)</li>
          <li><strong>Best For:</strong> Premium products, fragile electronics, luxury goods</li>
        </ul>
        
        <h3>Real-World Comparison: E-Commerce Mailer Box Order</h3>
        <p><strong>Product:</strong> Handmade jewelry shipped to US customers</p>
        <p><strong>Order Size:</strong> 5,000 boxes</p>
        
        <table>
          <tr>
            <th>Cost Factor</th>
            <th>250 GSM</th>
            <th>400 GSM</th>
          </tr>
          <tr>
            <td>Box Unit Cost</td>
            <td>$0.18</td>
            <td>$0.30</td>
          </tr>
          <tr>
            <td>Total Box Cost (5000)</td>
            <td>$900</td>
            <td>$1,500</td>
          </tr>
          <tr>
            <td>Total Weight (kg)</td>
            <td>600kg</td>
            <td>960kg</td>
          </tr>
          <tr>
            <td>Sea Freight Cost</td>
            <td>$300</td>
            <td>$480</td>
          </tr>
          <tr>
            <td>TOTAL PROJECT</td>
            <td>$1,200</td>
            <td>$1,980</td>
          </tr>
          <tr>
            <td>Cost Per Unit</td>
            <td>$0.24</td>
            <td>$0.40</td>
          </tr>
        </table>
        
        <h3>How to Decide: A Decision Framework</h3>
        <p><strong>Choose 250 GSM if:</strong></p>
        <ul>
          <li>Products weigh less than 500g</li>
          <li>Shipping speed is critical (lighter = lower air freight)</li>
          <li>Budget-conscious customers (fashion, books)</li>
          <li>Short distances (domestic or regional)</li>
        </ul>
        
        <p><strong>Choose 400 GSM if:</strong></p>
        <ul>
          <li>Products are fragile or valuable</li>
          <li>Long-distance shipping (25+ days)</li>
          <li>Premium brand image is priority</li>
          <li>Customer touchpoint justifies cost</li>
        </ul>
        
        <h3>Pro Tips from Cosmo Communication</h3>
        <ul>
          <li><strong>Hybrid Approach:</strong> Use 400 GSM exterior + 250 GSM interior for premium look at lower cost</li>
          <li><strong>Coating Options:</strong> Matte or glossy coating adds rigidity without GSM increase</li>
          <li><strong>Compression Testing:</strong> We conduct crush testing to guarantee box durability</li>
          <li><strong>Eco-Consideration:</strong> Lighter boxes reduce carbon footprint (important for sustainable brands)</li>
        </ul>
        
        <p>Cosmo Communication manufactures both 250 GSM and 400 GSM boxes at scale. Contact our team to discuss the optimal paper weight for your specific product and market.</p>
      `,
      keywords: 'paper weight, GSM, packaging density, mailer boxes, 250GSM, 400GSM, packaging materials'
    },
  ];

  const categories = [
    { id: 'all', name: 'All Articles' },
    { id: 'design-guide', name: 'Design Guide' },
    { id: 'logistics', name: 'Logistics & Shipping' },
    { id: 'materials', name: 'Materials & Specs' },
  ];

  const filteredPosts = selectedCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12 mt-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Printing & Packaging Blog
            </h1>
            <p className="text-xl text-gray-600">
              Expert insights for graphic designers, product managers, and e-commerce businesses on custom printing, packaging design, and international B2B solutions.
            </p>
          </div>

          {/* Category Filter */}
          <div className="mb-10 flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full font-medium transition ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-blue-600'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Blog Posts Grid */}
          <div className="grid gap-8">
            {filteredPosts.map(post => (
              <article 
                key={post.id}
                className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-sm text-gray-500">{post.date}</span>
                    <span className="text-sm text-gray-500">•</span>
                    <span className="text-sm text-gray-500">{post.readTime}</span>
                  </div>
                  
                  <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-blue-600">
                    <Link to={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h2>
                  
                  <p className="text-gray-600 mb-4">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {post.keywords.split(', ').slice(0, 3).map((keyword, idx) => (
                        <span 
                          key={idx}
                          className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                    <Link 
                      to={`/blog/${post.slug}`}
                      className="text-blue-600 font-semibold hover:text-blue-800"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 bg-blue-600 text-white rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Transform Your Packaging?
            </h3>
            <p className="text-lg mb-6">
              Let our expert team help you choose the perfect printing and packaging solution for your B2B business.
            </p>
            <Link
              to="/contact-us"
              className="inline-block bg-white text-blue-600 font-semibold px-8 py-3 rounded hover:bg-gray-100 transition"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Blog;
