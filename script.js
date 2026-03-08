let mrtg_form = document.getElementById('mrtg-form')
            let option_repayment_button = document.getElementById(
                'mrtg-type-repayment-btn'
            )
            let option_repayment = document.getElementById(
                'mrtg-type-repayment'
            )
            let option_interest = document.getElementById('mrtg-type-interest')
            let option_interest_button = document.getElementById(
                'mrtg-type-interest-btn'
            )
            let mrtg_amt = document.getElementById('mrtg-amt')
            let mrtg_term = document.getElementById('mrtg-term')
            let mrtg_rate = document.getElementById('mrtg-rate')

            let mrtg_amt_err = document.getElementById('mrtg-amt-error')
            let mrtg_term_err = document.getElementById('mrtg-term-error')
            let mrtg_rate_err = document.getElementById('mrtg-rate-error')
            let mrtg_type_err = document.getElementById('mrtg-type-error')

            let mrtg_amt_hint = document.getElementById('dollar-hint')
            let mrtg_term_hint = document.getElementById('years-hint')
            let mrtg_rate_hint = document.getElementById('percent-hint')

            let res_monthly_payments = document.getElementById(
                'res-monthly-payments'
            )
            let res_total = document.getElementById('res-total')
            let init_res_cntr = document.getElementById('init-res-container')
            let final_res_cntr = document.getElementById('final-res-container')

            let mrtg_type = ''

            mrtg_type_buttons = document.getElementById('input[type="radio"]')

            mrtg_form.addEventListener('submit', (e) => {
                e.preventDefault()
                console.log('In submit')

                let parsedMrtgAmt, parsedMrtgTerm, parsedMrtgRate

                console.log(mrtg_type)
                // Run validation of inputs
                let inputsValid = true
                //Formatting
                // Mortgage Amount
                if (mrtg_amt.value) {
                    parsedMrtgAmt = Number.parseFloat(
                        mrtg_amt.value.replace(',', '')
                    )
                    console.log(parsedMrtgAmt)
                    if (Number.isNaN(parsedMrtgAmt)) {
                        inputsValid = false
                        addFieldAndHintError(
                            mrtg_amt,
                            mrtg_amt_hint,
                            mrtg_amt_err,
                            'Error: Not a number'
                        )
                    } else if (parsedMrtgAmt < 1 || parsedMrtgAmt > 100000000) {
                        inputsValid = false
                        addFieldAndHintError(
                            mrtg_amt,
                            mrtg_amt_hint,
                            mrtg_amt_err,
                            'Error: Mortgage amount must be between $1.00 and $100,000,000.00'
                        )
                    } else {
                        removeFieldAndHintError(
                            mrtg_amt,
                            mrtg_amt_hint,
                            mrtg_amt_err
                        )
                    }
                } else {
                    inputsValid = false
                    addFieldAndHintError(
                        mrtg_amt,
                        mrtg_amt_hint,
                        mrtg_amt_err,
                        'This field is required'
                    )
                }

                // Mortgage Term
                if (mrtg_term.value) {
                    parsedMrtgTerm = Number.parseFloat(mrtg_term.value)
                    console.log(parsedMrtgTerm)
                    if (Number.isNaN(parsedMrtgTerm)) {
                        inputsValid = false
                        addFieldAndHintError(
                            mrtg_term,
                            mrtg_term_hint,
                            mrtg_term_err,
                            'Error: Not a number'
                        ) // Need to add a error field for each of these inputs and write this function
                    } else if (parsedMrtgTerm < 1 || parsedMrtgTerm > 100) {
                        inputsValid = false
                        addFieldAndHintError(
                            mrtg_term,
                            mrtg_term_hint,
                            mrtg_term_err,
                            'Error: Mortgage term must be between 1 and 100 years'
                        )
                    } else if (parsedMrtgTerm % 1 !== 0) {
                        inputsValid = false
                        addFieldAndHintError(
                            mrtg_term,
                            mrtg_term_hint,
                            mrtg_term_err,
                            'Error: Mortgage term must be a whole number'
                        )
                    } else {
                        removeFieldAndHintError(
                            mrtg_term,
                            mrtg_term_hint,
                            mrtg_term_err
                        )
                    }
                } else {
                    inputsValid = false
                    addFieldAndHintError(
                        mrtg_term,
                        mrtg_term_hint,
                        mrtg_term_err,
                        'This field is required'
                    )
                }

                // Mortgage Rate
                if (mrtg_rate.value) {
                    parsedMrtgRate = Number.parseFloat(mrtg_rate.value)
                    console.log(parsedMrtgRate)
                    if (Number.isNaN(parsedMrtgRate)) {
                        inputsValid = false
                        addFieldAndHintError(
                            mrtg_rate,
                            mrtg_rate_hint,
                            mrtg_rate_err,
                            'Error: Not a number'
                        )
                    } else if (parsedMrtgRate < 0.01 || parsedMrtgRate > 100) {
                        inputsValid = false
                        addFieldAndHintError(
                            mrtg_rate,
                            mrtg_rate_hint,
                            mrtg_rate_err,
                            'Error: Mortgage rate must be between 0.01% and 100%'
                        )
                    } else {
                        removeFieldAndHintError(
                            mrtg_rate,
                            mrtg_rate_hint,
                            mrtg_rate_err
                        )
                    }
                } else {
                    inputsValid = false
                    addFieldAndHintError(
                        mrtg_rate,
                        mrtg_rate_hint,
                        mrtg_rate_err,
                        'This field is required'
                    )
                }

                // Mortgage Type
                if (!mrtg_type) {
                    inputsValid = false
                    addFieldTextError(mrtg_type_err, 'This field is required')
                } else {
                    if (mrtg_type !== 'repayment' && mrtg_type !== 'interest') {
                        inputsValid = false
                        addFieldTextError(
                            mrtg_type_err,
                            'Error: "Repayment" or "Interest Only" are the only valid inputs'
                        )
                    } else {
                        removeFieldTextError(mrtg_type_err)
                    }
                }

                // Format amt, rate, rate if needed
                console.log('Are inputs valid: ', inputsValid)
                if (!inputsValid) {
                    return
                }

                let monthly, total
                switch (mrtg_type) {
                    case 'repayment':
                        console.log(
                            parsedMrtgAmt,
                            ' - ',
                            parsedMrtgTerm,
                            ' - ',
                            parsedMrtgRate
                        )
                        monthly = calculateMonthlyMortgageCost(
                            parsedMrtgAmt,
                            parsedMrtgTerm,
                            parsedMrtgRate
                        )
                        total = calculateTotalMortgageCost(
                            parsedMrtgAmt,
                            parsedMrtgTerm,
                            parsedMrtgRate
                        )
                        console.log(monthly, ' - ', total)
                        break
                    case 'interest':
                        monthly = calculateMonthlyInterestCost(
                            parsedMrtgAmt,
                            parsedMrtgTerm,
                            parsedMrtgRate
                        )
                        total = calculateTotalInterestCost(
                            parsedMrtgAmt,
                            parsedMrtgTerm,
                            parsedMrtgRate
                        )
                        break
                }
                console.log(monthly, ' - ', total)
                showResults(formatCost(monthly), formatCost(total))
            })

            function selectMrtgType(type) {
                mrtg_type = type
                switch (type) {
                    case 'repayment':
                        option_interest.checked = false
                        option_repayment.checked = true
                        option_repayment_button.classList.add('selected-radio')
                        option_interest_button.classList.remove(
                            'selected-radio'
                        )
                        break
                    case 'interest':
                        option_repayment.checked = false
                        option_interest.checked = true
                        option_interest_button.classList.add('selected-radio')
                        option_repayment_button.classList.remove(
                            'selected-radio'
                        )
                        break
                }
            }

            function addHintError(field) {
                field.classList.add('error-hint')
            }

            function addFieldTextError(field_err, error_text) {
                field_err.classList.add('show-input-error')
                field_err.innerText = error_text
            }

            function addInputFieldError(field) {
                field.classList.add('invalid-input')
            }

            function addFieldError(field, field_err, error_text) {
                addInputFieldError(field)
                addFieldTextError(field_err, error_text)
            }

            function addFieldAndHintError(
                field,
                field_hint,
                field_error,
                error_text
            ) {
                addInputFieldError(field)
                addHintError(field_hint)
                addFieldTextError(field_error, error_text)
            }

            function removeHintError(field) {
                field.classList.remove('error-hint')
            }

            function removeFieldTextError(field_err) {
                field_err.classList.remove('show-input-error')
                field_err.innerText = ''
            }

            function removeInputError(field) {
                field.classList.remove('invalid-input')
            }

            function removeFieldError(field, field_err) {
                removeInputError(field)
                removeFieldTextError(field_err)
            }

            function removeFieldAndHintError(field, field_hint, field_err) {
                removeInputError(field)
                removeFieldTextError(field_err)
                removeHintError(field_hint)
            }

            function showResults(monthly, total) {
                init_res_cntr.classList.add('hidden-container')
                final_res_cntr.classList.remove('hidden-container')
                final_res_cntr.parentElement.classList.remove('justify-center')
                res_monthly_payments.innerText = `$${monthly}`
                res_total.innerText = `$${total}`
            }

            function formatCost(cost) {
                strCost = cost.toFixed(2).toString()
                decimalIndex = strCost.indexOf('.')
                splitDecimal = strCost.substring(decimalIndex, strCost.length)
                splitRevCost = strCost
                    .substring(
                        0,
                        decimalIndex > 0 ? decimalIndex : strCost.length
                    )
                    .split('')
                    .reverse()
                newCost = ''
                for (let i = 0; i < splitRevCost.length; i++) {
                    console.log(
                        'i :',
                        i,
                        ' | i -1 = ',
                        i - 1,
                        ' | (i-1) % 3 = ',
                        (i - 1) % 3
                    )
                    if (i > 0 && i % 3 === 0) {
                        newCost += `,${splitRevCost[i]}`
                    } else {
                        newCost += splitRevCost[i]
                    }
                }
                return newCost.split('').reverse().join('') + splitDecimal
            }

            function calculateMonthlyInterestCost(amount, term, rate) {
                let monthlyRate = rate / 12 / 100
                return amount * monthlyRate
            }

            function calculateTotalInterestCost(amount, term, rate) {
                let monthlyInterestCost = calculateMonthlyInterestCost(
                    amount,
                    term,
                    rate
                )
                return monthlyInterestCost * (term * 12)
            }

            function calculateMonthlyMortgageCost(amount, term, rate) {
                let monthlyRate = rate / 12 / 100
                let numPayments = term * 12
                let monthlyMrtgCost =
                    amount *
                    ((monthlyRate * (1 + monthlyRate) ** numPayments) /
                        ((1 + monthlyRate) ** numPayments - 1))
                return monthlyMrtgCost
            }

            function calculateTotalMortgageCost(amount, term, rate) {
                let monthlyMrtgCost = calculateMonthlyMortgageCost(
                    amount,
                    term,
                    rate
                )
                return monthlyMrtgCost * (term * 12)
            }

            function clearInputs() {
                mrtg_form.reset()
                option_interest_button.classList.remove('selected-radio')
                option_repayment_button.classList.remove('selected-radio')
                init_res_cntr.classList.remove('hidden-container')
                final_res_cntr.classList.add('hidden-container')
                final_res_cntr.parentElement.classList.add('justify-center')
            }