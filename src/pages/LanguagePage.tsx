import { FC, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Page } from '@/components/Page';

const AVAILABLE_LANGUAGES = ['English', 'Spanish', 'French'];

export const LanguagePage: FC = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string>('English');

  const handleSelect = (lang: string) => {
    setSelected(lang);
    // TODO: persist language selection and apply localization
    navigate(-1);
  };

  return (
    <Page back={true}>
      <div className="flex flex-col h-screen bg-[#0A0F24] text-white">
        <div className="px-4 py-4">
          <h1 className="text-xl font-semibold">Select Language</h1>
        </div>
        <div className="px-4 space-y-2">
          {AVAILABLE_LANGUAGES.map((lang) => (
            <div
              key={lang}
              onClick={() => handleSelect(lang)}
              className="flex items-center justify-between bg-[#1B213A] rounded-xl px-4 py-3 cursor-pointer"
            >
              <span>{lang}</span>
              {selected === lang && (
                <img
                  src="check.svg"
                  alt="Selected"
                  className="w-4 h-4"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </Page>
  );
};

export default LanguagePage;