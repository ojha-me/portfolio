import Image from 'next/image';

export default function LeadTanuki() {
  return (
    <section id="project-detail" className="py-12 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-2 text-center">
          LeadTanuki
        </h1>

        <p className="text-center text-sm text-gray-600 mb-2">
          AI co-founder for solo SaaS founders
        </p>

        <div className="flex justify-center mb-8">
          <a
            href="https://leadtanuki.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg transition-all duration-200 hover:bg-blue-700 hover:-translate-y-0.5 active:scale-95"
          >
            LeadTanuki: AI co-founder for solo SaaS founders
          </a>
        </div>

        <div className="flex justify-center mb-8">
          <Image
            src="https://leadtanuki.com/apple-icon.png"
            alt="LeadTanuki logo"
            width={120}
            height={120}
            className="rounded-lg shadow"
            priority
          />
        </div>

        <p className="text-gray-700 text-sm mb-8">
          A project exploring AI-assisted marketing and growth for solo SaaS founders. LeadTanuki is an AI co-founder for solo SaaS founders. It finds buyer-intent leads from public conversations, figures out your best growth channels, and plans your day, so you're not doing marketing and growth alone. LeadTanuki was started to help find leads and streamline the development of SWEPrep.
        </p>

        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-2">Key Features</h2>
            <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
              <li>Finds buyer-intent leads from public conversations</li>
              <li>Figures out the best growth channels for a product</li>
              <li>Plans the day around marketing and growth work</li>
              <li>AI-assisted marketing and growth support for solo SaaS founders</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">Status</h2>
            <p className="text-gray-700 text-sm">
              Live at{' '}
              <a
                href="https://leadtanuki.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                leadtanuki.com
              </a>
              .
            </p>
          </div>
        </div>

        {/* Back Link */}
        <div className="mt-10 text-center">
          <a
            href="/#projects"
            className="text-blue-600 hover:underline font-medium"
          >
            ← Back
          </a>
        </div>
      </div>
    </section>
  );
}
