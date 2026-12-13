import { SKIP_BTN_SVG } from "./assets";

export interface PrologueProps {
  onChangeChapter?: () => void;
  onSkipChapter?: () => void;
}

export function Prologue({ onChangeChapter, onSkipChapter }: PrologueProps) {
  return (
    <div className="prologue">
      <div className="prologue__bg" />
      <div className="prologue__frame" />
      <div className="prologue__search-box">
        <div className="prologue__search-wrapper">
          <div className="prologue__search-line prologue__search-line_type_1">
            <div />
          </div>
          <div className="prologue__search-line prologue__search-line_type_2">
            <div />
          </div>
          <div className="prologue__search-bar">
            <div className="prologue__search-word">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </div>
      <div className="prologue__view-box">
        <div className="prologue__loading">
          <div />
        </div>
        <div className="prologue__bg-effects">
          <div />
          <div />
          <div />
        </div>
        <div className="prologue__catchcopy">
          <div />
          <div />
          <div />
        </div>
      </div>
      <div className="prologue__end">
        <div />
        <div />
        <div onAnimationEnd={onChangeChapter} />
      </div>
      <div className="prologue__skip" onClick={onSkipChapter}>
        <img className="skip" src={SKIP_BTN_SVG} alt="スキップボタン" />
      </div>
    </div>
  );
}
