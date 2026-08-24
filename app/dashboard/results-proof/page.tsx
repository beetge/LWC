import { ResultsProofGallery } from "@/components/dashboard/ResultsProofGallery";

export default function ResultsProofPage() {
  return (
    <main className="dashboard-content">
      <div className="dashboard-title">
        <div>
          <h1>Results and Proof</h1>
          <p>Browse approved results, testimonials, screenshots, and other proof by category.</p>
        </div>
      </div>
      <ResultsProofGallery />
    </main>
  );
}
