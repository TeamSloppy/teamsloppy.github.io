// Update the verified release and asset together; native-only releases may omit CLI packages.
export const macVersion = '2.7.0'
const macRelease = `https://github.com/TeamSloppy/Sloppy/releases/download/v${macVersion}`
export const macDownloadUrl = `${macRelease}/Sloppy-macos-universal-${macVersion}.dmg`
export const macChecksumUrl = `${macRelease}/SHA256SUMS.txt`

export const iosAppStoreUrl = 'https://apps.apple.com/app/id6811777701'
