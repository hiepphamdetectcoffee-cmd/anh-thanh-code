import { URLS } from "../../urls";

function TipLink() {
  return (
    <a
      className="text-xs underline text-gray-500 text-right"
      href={URLS.tips}
      target="_blank"
      rel="noopener"
    >
      Mẹo để có kết quả đẹp hơn
    </a>
  );
}

export default TipLink;
