/**
 * Custom message overrides for SBMF.
 *
 * These override specific translation keys that are normally pulled from
 * Transifex via `make pull_translations`. Keeping them in a separate file
 * (instead of editing the generated `src/i18n/index.js`) means they will
 * NOT be wiped out the next time translations are pulled, since
 * `pull_translations` only deletes/regenerates `src/i18n/messages` and
 * `src/i18n/index.js`.
 *
 * This object is merged in *after* the pulled messages in `src/index.jsx`,
 * so these values take priority over whatever Transifex provides for the
 * same message ids.
 */
const customMessages = {
  ar: {
    // Simplified education levels requested by the client (no extra
    // parenthetical detail per stage, since those distinctions aren't
    // used in Saudi Arabia).
    'profile.education.levels.p': 'الدكتوراه',
    'profile.profile.information': 'الملف الشخصي',
    'profile.education.levels.m': 'الماجستير',
    'profile.education.levels.b': 'البكالوريوس',
    'profile.education.levels.a': 'شهادة مهنية / دبلوم',
    'profile.education.levels.hs': 'المرحلة الثانوية',
    'profile.education.levels.jhs': 'المرحلة المتوسطة',
    'profile.education.levels.el': 'المرحلة الابتدائية',
    'profile.education.levels.none': 'دون تعليم رسمي',
    'profile.education.levels.o': 'نوع آخر من التعليم',
    'profile.formcontrols.who.can.see': 'صلاحية العرض',

  },
};

export default customMessages;
