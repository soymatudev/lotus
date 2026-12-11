<?php

namespace Admi;

/**
 * DeClien
 *
 * @Table(name="de_clien")
 * @Entity
 */
class DeClien
{
    public function getASClassName()
    {
        return 'Admi.DeClien';
    }

    /**
     * @var string $cveCte
     *
     * @Column(name="cve_cte", type="string", length=6, nullable=false)
     * @Id
     */
    public $cveCte;

    /**
     * @var string $numDat
     *
     * @Column(name="num_dat", type="string", length=2, nullable=false)
     * @Id
     */
    public $numDat;

    /**
     * @var string $dato
     *
     * @Column(name="dato", type="string", length=40, nullable=true)
     */
    public $dato;


    /**
     * Set cveCte
     *
     * @param string $cveCte
     */
    public function setCveCte($cveCte)
    {
        $this->cveCte = $cveCte;
    }

    /**
     * Get cveCte
     *
     * @return string $cveCte
     */
    public function getCveCte()
    {
        return $this->cveCte;
    }

    /**
     * Set numDat
     *
     * @param string $numDat
     */
    public function setNumDat($numDat)
    {
        $this->numDat = $numDat;
    }

    /**
     * Get numDat
     *
     * @return string $numDat
     */
    public function getNumDat()
    {
        return $this->numDat;
    }

    /**
     * Set dato
     *
     * @param string $dato
     */
    public function setDato($dato)
    {
        $this->dato = $dato;
    }

    /**
     * Get dato
     *
     * @return string $dato
     */
    public function getDato()
    {
        return $this->dato;
    }
}