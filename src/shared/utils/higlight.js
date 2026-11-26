const escapeHTML = (unSaveStr) => {
    return unSaveStr
        .replaceAll(/&/g, '&amp;')
        .replaceAll(/</g, '&lt;')
        .replaceAll(/>/g, '&gt;')
        .replaceAll(/"/g, '&quot;')
        .replaceAll(/'/g, '&#39;')
}

const escapeRegExp = (unSaveStr) => {
    return unSaveStr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export const highLightCaseInsensitive = (text, query) => {
    const saveTekst = escapeHTML(text)
    const querryFormatted = query.trim()

    if (querryFormatted.length === 0){
        return saveTekst
    }

    const pattern = new RegExp(escapeRegExp(querryFormatted), 'ig')

    return saveTekst.replace(
        pattern, 
        `<mark>$&</mark>`
    )
}